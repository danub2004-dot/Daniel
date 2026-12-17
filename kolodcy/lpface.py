"""Оживление лиц через LivePortrait (CPU): рот по громкости голоса, моргание, кивки.
Нужен клон https://github.com/KwaiVGI/LivePortrait и его веса (путь в LP_DIR)."""
import os, sys
import numpy as np, cv2, torch

LP_DIR = os.environ.get("LP_DIR", "/tmp/claude-0/s/012259491515/scratchpad/lp")
sys.path.insert(0, LP_DIR)
from src.config.inference_config import InferenceConfig
from src.config.crop_config import CropConfig
from src.live_portrait_wrapper import LivePortraitWrapper
from src.utils.cropper import Cropper
from src.utils.camera import get_rotation_matrix
from src.utils.crop import prepare_paste_back, paste_back
from src.utils.retargeting_utils import calc_eye_close_ratio, calc_lip_close_ratio

torch.set_num_threads(4)
_inf = InferenceConfig(flag_force_cpu=True, flag_use_half_precision=False)
_crop = CropConfig(flag_force_cpu=True)
wrapper = LivePortraitWrapper(inference_cfg=_inf)
cropper = Cropper(crop_cfg=_crop, flag_force_cpu=True)


def detect(img_rgb):
    """Список лиц: [(x0,y0,x1,y1,score), ...]"""
    bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
    faces = cropper.face_analysis_wrapper.get(bgr, flag_do_landmark_2d_106=False, direction="large-small")
    return [tuple(int(v) for v in f.bbox) + (float(f.det_score),) for f in faces]


class Face:
    """Готовит лицо из области region=(x0,y0,x1,y1) картинки и рендерит его с новыми параметрами."""

    def __init__(self, img_rgb, region, scale=2.3):
        x0, y0, x1, y1 = region
        self.full = img_rgb
        self.region = region
        sub = img_rgb[y0:y1, x0:x1]
        # LivePortrait лучше работает, когда лицо крупное: увеличим область
        k = max(1.0, 640 / max(sub.shape[:2]))
        self.k = k
        self.sub = cv2.resize(sub, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC) if k > 1 else sub.copy()
        _crop.scale = scale
        cropper.update_config(_crop.__dict__)
        info = cropper.crop_source_image(self.sub, _crop)
        if info is None:
            raise RuntimeError(f"лицо не найдено в области {region}")
        self.lmk = info["lmk_crop"]
        self.M = info["M_c2o"]
        self.mask = prepare_paste_back(_inf.mask_crop, self.M, dsize=(self.sub.shape[1], self.sub.shape[0]))
        I_s = wrapper.prepare_source(info["img_crop_256x256"])
        self.kp_info = wrapper.get_kp_info(I_s)
        self.f_s = wrapper.extract_feature_3d(I_s)
        self.x_s = wrapper.transform_keypoint(self.kp_info)
        self.R_s = get_rotation_matrix(self.kp_info["pitch"], self.kp_info["yaw"], self.kp_info["roll"])
        self.eye0 = float(calc_eye_close_ratio(self.lmk[None]).mean())
        self.lip0 = float(calc_lip_close_ratio(self.lmk[None])[0][0])

    @torch.no_grad()
    def render(self, lip=0.0, eye=1.0, pitch=0.0, yaw=0.0, roll=0.0, smile=0.0):
        """lip: 0..1 насколько открыт рот; eye: 1 открыты, 0 закрыты; углы в градусах."""
        ki = self.kp_info
        R_d = get_rotation_matrix(ki["pitch"] + pitch, ki["yaw"] + yaw, ki["roll"] + roll)
        R_new = (R_d @ self.R_s.permute(0, 2, 1)) @ self.R_s
        delta = ki["exp"].clone()
        if smile:
            delta[0, 20, 1] += smile * -0.01; delta[0, 14, 1] += smile * -0.02
            delta[0, 17, 1] += smile * 0.0065; delta[0, 17, 2] += smile * 0.003
            delta[0, 13, 1] += smile * -0.00275; delta[0, 16, 1] += smile * -0.00275
            delta[0, 3, 1] += smile * -0.0035; delta[0, 7, 1] += smile * -0.0035
        x_d = ki["scale"] * (ki["kp"] @ R_new + delta) + ki["t"]
        target_eye = self.eye0 * eye
        e = wrapper.calc_combined_eye_ratio([[target_eye]], self.lmk)
        x_d = x_d + wrapper.retarget_eye(self.x_s, e)
        target_lip = self.lip0 + lip * 0.55
        if abs(target_lip - self.lip0) > 1e-3:
            l = wrapper.calc_combined_lip_ratio([[target_lip]], self.lmk)
            x_d = x_d + wrapper.retarget_lip(self.x_s, l)
        x_d = wrapper.stitching(self.x_s, x_d)
        out = wrapper.parse_output(wrapper.warp_decode(self.f_s, self.x_s, x_d)["out"])[0]
        sub = paste_back(out, self.M, self.sub, self.mask)
        x0, y0, x1, y1 = self.region
        if self.k > 1:
            sub = cv2.resize(sub, (x1 - x0, y1 - y0), interpolation=cv2.INTER_AREA)
        img = self.full.copy()
        img[y0:y1, x0:x1] = sub
        return img
