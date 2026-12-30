# Builds the deck mode images from the originals: card frames in nine colours plus gold,
# the mana circle and the card back. Needs opencv-python and numpy. Run: python3 build_deck.py
import os
from pathlib import Path
import cv2
import numpy as np

SRC = Path(__file__).resolve().parent
IMG = SRC.parent / 'img'
WEBP = cv2.IMWRITE_WEBP_QUALITY

card = cv2.imread(str(SRC / 'templates' / 'deck-creature.png'))
XS, Y = [266, 340, 415, 490, 566], 753  # the five circles painted on the original

# erase the circles: fill them with the dark area 110 px above
mask = np.zeros(card.shape[:2], np.uint8)
for x in XS:
    cv2.circle(mask, (x, Y), 39, 255, -1)
f = cv2.GaussianBlur(mask, (0, 0), 3).astype(np.float32)[:, :, None] / 255
base = (card * (1 - f) + np.roll(card, 110, axis=0).astype(np.float32) * f).astype(np.uint8)

# one circle alone, used for the mana cost
a = np.zeros((80, 80), np.uint8)
cv2.circle(a, (40, 40), 35, 255, -1, cv2.LINE_AA)
ring = cv2.cvtColor(card[Y - 40:Y + 40, 415 - 40:415 + 40], cv2.COLOR_BGR2BGRA)
ring[:, :, 3] = a
cv2.imwrite(str(IMG / 'deck_pip.webp'), ring, [WEBP, 92])

# transparency outside the card: the black connected to the borders
dark = (base.max(axis=2) < 34).astype(np.uint8)
pad = cv2.copyMakeBorder(dark, 1, 1, 1, 1, cv2.BORDER_CONSTANT, value=1)
cv2.floodFill(pad, None, (0, 0), 2)
solid = np.where(pad[1:-1, 1:-1] == 2, 0, 255).astype(np.uint8)
# the dark stat slots touch the outer black through thin gaps: everything inside the metal border stays opaque
inner = np.array([[70, 34], [762, 34], [806, 78], [806, 1180], [762, 1222], [70, 1222], [26, 1180], [26, 78]])
cv2.fillConvexPoly(solid, inner, 255)
alpha = cv2.GaussianBlur(solid, (0, 0), 0.8)

hsv = cv2.cvtColor(base, cv2.COLOR_BGR2HSV)
flame = (hsv[:, :, 0] > 85) & (hsv[:, :, 0] < 135) & (hsv[:, :, 1] > 30)


def hue(h):
    x = hsv.copy()
    x[:, :, 0][flame] = h
    return cv2.cvtColor(x, cv2.COLOR_HSV2BGR)


gold = hue(19).astype(np.float32)
gold[~flame] *= np.array([0.45, 0.82, 1.12], np.float32)

# wanderers: a darker, fuller red
bordeaux = hsv.copy()
bordeaux[:, :, 0][flame] = 172
bordeaux[:, :, 1][flame] = np.clip(bordeaux[:, :, 1][flame] * 1.05, 0, 255).astype(np.uint8)
bordeaux[:, :, 2][flame] = (bordeaux[:, :, 2][flame] * 0.55).astype(np.uint8)
bordeaux = cv2.cvtColor(bordeaux, cv2.COLOR_HSV2BGR)

# spells: silver flames, and a plain plate over the three stat slots
silver = hsv.copy()
silver[:, :, 1][flame] = (silver[:, :, 1][flame] * 0.12).astype(np.uint8)
silver = cv2.cvtColor(silver, cv2.COLOR_HSV2BGR)
x0, y0, x1, y1 = 74, 1058, 758, 1184
plate = cv2.resize(silver[890:985, 120:712], (x1 - x0, y1 - y0), interpolation=cv2.INTER_CUBIC)
cv2.rectangle(plate, (1, 1), (x1 - x0 - 2, y1 - y0 - 2), (60, 58, 56), 3, cv2.LINE_AA)
cv2.rectangle(plate, (7, 7), (x1 - x0 - 8, y1 - y0 - 8), (150, 146, 140), 2, cv2.LINE_AA)
silver[y0:y1, x0:x1] = plate

# file letter: (name of the full-size template, picture)
cards = {
    'g': ('ghosts', base), 'm': ('monsters', hue(87)), 'v': ('plants', hue(56)), 'i': ('insects', hue(13)), 'n': ('night', hue(136)),
    'w': ('spells', silver), 'l': ('light', hue(27)), 'r': ('beasts', hue(179)), 'b': ('wanderers', bordeaux), 'p': ('robots', hue(158)), 'y': ('gold', np.clip(gold, 0, 255).astype(np.uint8)),
}
for k, (name, im) in cards.items():
    cv2.imwrite(str(SRC / 'templates' / f'deck-{name}.png'), im)
    rgba = np.dstack([im, alpha])
    cv2.imwrite(str(IMG / f'deck_{k}.webp'), cv2.resize(rgba, (640, 960), interpolation=cv2.INTER_AREA), [WEBP, 88])
    # small card: without description and level plate
    small = np.vstack([rgba[0:800], rgba[1062:1248]])
    cv2.imwrite(str(IMG / f'deck_{k}_sm.webp'), cv2.resize(small, (416, 493), interpolation=cv2.INTER_AREA), [WEBP, 88])

back = cv2.imread(str(SRC / 'ui' / 'deck-back.png'))
cv2.imwrite(str(IMG / 'deck_back.webp'), cv2.resize(back[18:1232, 23:809], (624, 964), interpolation=cv2.INTER_CUBIC), [WEBP, 86])

# pozione dell'effetto: la carta ha il fondo nero, sopra il campo deve essere trasparente
def potion_fx():
    root = os.path.dirname(os.path.abspath(__file__))
    im = cv2.imread(os.path.join(root, '..', 'img', 'potion.webp'), cv2.IMREAD_UNCHANGED)
    bgr = im[..., :3].astype(np.float32)
    a = np.clip((bgr.max(axis=2) - 40) / 120.0, 0, 1) * (im[..., 3] / 255.0)
    # il vetro della bottiglia resta pieno anche dove è scuro: sagoma tracciata a mano (immagine 464x456)
    shape = np.array([[263, 90], [303, 94], [300, 128], [290, 142], [291, 188], [305, 215], [322, 248], [324, 290], [313, 335],
                      [302, 362], [312, 390], [282, 418], [235, 432], [185, 420], [155, 392], [160, 368], [147, 325], [148, 285],
                      [172, 235], [220, 197], [244, 180], [250, 140], [243, 130], [248, 115], [264, 110]], np.int32)
    solid = cv2.fillPoly(np.zeros(a.shape, np.float32), [shape], 1.0, cv2.LINE_AA)
    solid = cv2.GaussianBlur(solid, (13, 13), 0)
    alpha = np.maximum(a, solid)
    rgb = np.where(solid[..., None] > 0.5, bgr, np.clip(bgr / np.maximum(a, 0.05)[..., None], 0, 255))
    out = np.dstack([rgb, alpha * 255]).astype(np.uint8)
    cv2.imwrite(os.path.join(root, '..', 'img', 'fx_potion.webp'), out, [cv2.IMWRITE_WEBP_QUALITY, 90])

potion_fx()
