"""2.5D-анимация: камера «пролетает» сквозь картинку с учётом карты глубины.
Передний план двигается сильнее заднего — получается объёмный эффект."""
import numpy as np, cv2

W, H = 1080, 1920
FLAT = {"06", "14"}  # схемы в разрезе: без параллакса, только плавный наезд

_cache = {}

def load(img_id):
    if img_id not in _cache:
        im = cv2.imread(f"img/{img_id}.png", cv2.IMREAD_COLOR)
        im = cv2.resize(im, (W, H), interpolation=cv2.INTER_LANCZOS4)
        d = np.load(f"depth/{img_id}.npy").astype(np.float32)
        d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC)
        # сгладить и чуть "раздуть" передний план, чтобы края не рвались
        d = cv2.dilate(d, np.ones((9, 9), np.uint8))
        d = cv2.GaussianBlur(d, (0, 0), 6)
        _cache[img_id] = (im, d)
    return _cache[img_id]

YY, XX = np.mgrid[0:H, 0:W].astype(np.float32)
CX, CY = W / 2, H / 2

def ease(t):
    return t * t * (3 - 2 * t)

def frame(img_id, cam, t, tsec, override=None):
    """t: 0..1 прогресс сцены, tsec: время в секундах (для «дыхания» камеры)."""
    im, d = load(img_id)
    if override is not None:  # кадр с оживлённым лицом (тот же размер, что исходник)
        im = cv2.resize(override, (W, H), interpolation=cv2.INTER_LANCZOS4)
    e = ease(t)
    flat = img_id in FLAT
    par = 0.0 if flat else 1.0

    base = 1.10           # запас, чтобы не было видно краёв
    zoom_bg, zoom_fg = 0.0, 0.0
    sx = sy = 0.0         # сдвиг заднего плана (px)
    px = py = 0.0         # дополнительный сдвиг переднего плана (px)
    if cam == "in":
        zoom_bg, zoom_fg = 0.06 * e, 0.10 * e * par
    elif cam == "out":
        zoom_bg, zoom_fg = 0.06 * (1 - e), 0.10 * (1 - e) * par
    elif cam in ("left", "right"):
        s = 1 if cam == "left" else -1
        sx = s * 40 * (e - 0.5)
        px = s * 70 * (e - 0.5) * par
        zoom_bg = 0.02
    elif cam in ("up", "down"):
        s = 1 if cam == "down" else -1
        sy = s * 70 * (e - 0.5)
        py = s * 40 * (e - 0.5) * par
        zoom_bg = 0.02
    # лёгкое «дыхание» ручной камеры
    bx = 3.0 * np.sin(tsec * 0.9)
    by = 2.5 * np.sin(tsec * 0.7 + 1.3)

    def src_coords(dd):
        z = base + zoom_bg + zoom_fg * dd
        X = CX + (XX - CX) / z - sx - px * dd - bx * (0.3 + dd)
        Y = CY + (YY - CY) / z - sy - py * dd - by * (0.3 + dd)
        return X.astype(np.float32), Y.astype(np.float32)

    # две итерации: глубину берём в точке, откуда пришёл пиксель
    X, Y = src_coords(d)
    d2 = cv2.remap(d, X, Y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    X, Y = src_coords(d2)
    return cv2.remap(im, X, Y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
