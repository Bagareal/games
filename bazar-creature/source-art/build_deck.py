# Builds the deck mode images from the originals: card frames in six colours plus gold,
# the mana circle and the card back. Needs opencv-python and numpy. Run: python3 build_deck.py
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
alpha = cv2.GaussianBlur(np.where(pad[1:-1, 1:-1] == 2, 0, 255).astype(np.uint8), (0, 0), 0.8)

hsv = cv2.cvtColor(base, cv2.COLOR_BGR2HSV)
flame = (hsv[:, :, 0] > 85) & (hsv[:, :, 0] < 135) & (hsv[:, :, 1] > 30)


def hue(h):
    x = hsv.copy()
    x[:, :, 0][flame] = h
    return cv2.cvtColor(x, cv2.COLOR_HSV2BGR)


gold = hue(19).astype(np.float32)
gold[~flame] *= np.array([0.45, 0.82, 1.12], np.float32)

# file letter: (name of the full-size template, picture)
cards = {
    'g': ('ghosts', base), 'm': ('monsters', hue(56)), 'i': ('insects', hue(13)), 'n': ('night', hue(136)),
    'l': ('light', hue(27)), 'r': ('beasts', hue(179)), 'y': ('gold', np.clip(gold, 0, 255).astype(np.uint8)),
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
