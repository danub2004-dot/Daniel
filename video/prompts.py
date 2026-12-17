STYLE = ("Classic 2D hand-drawn Disney animation feature film still, Disney Renaissance style, cel shading, clean line art, "
         "expressive faces and emotions, warm golden light from oil lamp and candles, rich saturated colors, cozy atmosphere. ")
NOTEXT = " No text, no letters, no captions, no watermark."
IZBA = ("Interior of a cozy wooden Russian log cabin izba at night: big white plastered Russian stove, wooden table with brass samovar, "
        "baranki bagels and mugs with red folk patterns, hanging oil lamp, window with deep blue winter night and falling snow, "
        "decorated fir tree in the corner. ")
EMELYA = ("Emelya: slim young Russian peasant guy about 20, kind naive face, round cheeks, big blue eyes, freckles, small upturned nose "
          "with rosy red tip, messy spiky straw-blond hair sticking up, red kosovorotka shirt with embroidered collar and cuffs belted "
          "with a rope, grey trousers. ")
YAGA = ("Baba Yaga: tiny skinny old Russian witch granny, long hooked nose with a wart, sly narrow yellow eyes, sneaky grin showing "
        "one single fang, messy grey hair sticking out from a dark green headscarf with folk ornaments, dark shawl with fringe, "
        "wooden bead necklace, bony long fingers. ")

P = {
 1: IZBA + EMELYA + "He stands next to a funny crookedly decorated lopsided fir tree, star on top tilted sideways, garlands hanging unevenly, "
    "and proudly presents it with both open hands, beaming with happiness, big proud open smile. Medium full shot.",
 2: IZBA + YAGA + "She sits at the table by the brass samovar, drinking tea from a saucer held in her bony fingers, eyes slyly narrowed, "
    "cunning half smile. Medium shot.",
 3: IZBA + YAGA + "Close-up portrait: she raises one bony index finger up, sneaky wide grin showing her single fang, sly yellow eyes. Close-up.",
 4: IZBA + EMELYA + "Close-up portrait: Emelya is bewildered and confused, mouth wide open, eyes perfectly round and huge. Close-up.",
 5: "Old Russian village in winter, wooden huts half buried in snow, gloomy dark fir trees in grey fog, muted grey sad desaturated colors, "
    "melancholic gloomy atmosphere, overcast sky, no people. Wide shot.",
 6: "Old Russian village street in winter, grey muted colors. Several bearded Russian peasant men in sheepskin coats tulup and fur hats "
    "walk around a lone fir tree, avoiding it, waving it away with their hands, wary suspicious faces. Wide shot.",
 7: "Snowy town square in old Moscow, 1699. Tsar Peter the Great, tall, with small mustache, in green Preobrazhensky military coat and "
    "black tricorn hat, sternly reads a long unrolled paper scroll decree. Around him astonished boyars with long beards in tall fur hats "
    "and rich long kaftans, shocked faces. Medium wide shot.",
 8: "Festive 18th-century Russian town in winter at night, elegantly dressed people in 18th-century coats and dresses decorate wooden "
    "gates of houses with fir and pine branches, joyful faces, colorful fireworks bursting in the dark blue sky, snow. Wide shot.",
 9: "Old wooden Russian tavern kabak in winter at night. A small cut fir tree is tied upright with ropes on the roof ridge, "
    "sticking up directly above the front door like a sign. Warm golden light from the small windows, three cheerful bearded "
    "peasant men in brown sheepskin coats and fur hats walk through the open door laughing, snow. No animals, no Santa Claus. Wide shot.",
 10: IZBA + EMELYA + "Close-up: Emelya laughs out loud, head thrown back, eyes squeezed shut, holding his belly with both hands. Close-up.",
 11: IZBA + YAGA + "She nods with an important self-satisfied look, sipping tea from a patterned cup at the samovar. Medium shot.",
 12: "Grand imperial palace hall in Saint Petersburg, 19th century, golden light. A beautiful young empress in a lavish pale blue "
     "ball gown with a tiara lights candles on a tall richly decorated Christmas tree, delighted children in 19th-century clothes "
     "next to her. Medium wide shot.",
 13: "Rich 19th-century Russian living room with chandelier and parquet floor, children in festive 19th-century costumes, girls in "
     "lace dresses and boys in velvet suits, hold hands and dance in a circle around a Christmas tree decorated with candies, red "
     "apples and burning candles, joyful faces. Wide shot.",
 14: IZBA + EMELYA + "Emelya contentedly spreads his arms wide, palms up, satisfied shrug, cheerful smile as if saying that is all. Medium shot.",
 15: IZBA + YAGA + "She sternly shakes her head and wags her bony index finger in warning, strict frown. Medium close-up.",
 16: "Stern 1920s Soviet propaganda poster in cartoon style, constructivist composition, red black and beige colors, a big fir tree "
     "crossed out with a thick red X, stern stylized people in black leather jackets and caps standing with arms folded. "
     "No text, no letters.",
 17: "Poor small room in the 1920s at night, dim candle light, a family secretly decorates a tiny fir tree on a table, the father "
     "pulls the curtains shut, the mother and two children look over their shoulders anxiously. Medium shot.",
 18: IZBA + EMELYA + "Close-up: Emelya in total shock, hair standing straight up on end, eyes huge, mouth dropped open. Close-up.",
 19: "Close-up of an old yellowed 1930s newspaper held in a hand, columns of tiny unreadable blurry print and a vintage photo, "
     "next to it a patterned cup of tea with steam on a wooden table, warm lamp light. Close-up still life. No readable text.",
 20: "Huge festive 1930s Soviet New Year celebration in a big hall, a giant decorated New Year tree with a glowing red star on top, "
     "happy Soviet children in white shirts and red neckerchiefs dancing around, Ded Moroz with long white beard in red fur coat "
     "with a staff, confetti, garlands. Wide shot.",
 21: IZBA + YAGA + EMELYA + "Baba Yaga and Emelya sit together at the table by the samovar, Baba Yaga pours tea into Emelya's cup, "
     "both smiling warmly, snow falling outside the window. Medium wide shot.",
 22: IZBA + YAGA + "Close-up: Baba Yaga winks at the viewer, raising a patterned tea cup as a toast, sly grin with one fang. Close-up.",
}

def prompt(n):
    return STYLE + P[n] + NOTEXT
