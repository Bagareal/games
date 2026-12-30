# The glitched frames of the Robots: a corrupted copy of the pink templates. The plates that hold
# name, level, description and numbers stay clean; the tears move the card border too, so each
# picture is wider than the card (style.css lets it stick out). Run after build_deck.py.
# Needs opencv-python and numpy. Run: python3 build_glitch.py
import random
from pathlib import Path
import cv2
import numpy as np

SRC = Path(__file__).resolve().parent
IMG = SRC.parent / 'img'
W, P = 1024, 80          # working width of a card and extra room on each side


def glitch(bgra, plates):
    """bgra: a card W pixels wide with transparency; plates: function that paints the clean areas."""
    rng = random.Random(11)
    H = bgra.shape[0]
    base = np.pad(bgra, ((0, 0), (P, P), (0, 0)))
    g = base.copy()
    W2 = W + 2 * P

    def shift(y, h, dx, split):
        s = np.roll(base[y:y + h], dx, 1).copy()
        r, b = np.roll(s, -split, 1), np.roll(s, split, 1)
        s[:, :, 2], s[:, :, 0] = r[:, :, 2], b[:, :, 0]
        s[:, :, 3] = np.maximum.reduce([s[:, :, 3], r[:, :, 3], b[:, :, 3]])
        g[y:y + h] = s

    # tears
    y = 0
    while y < H:
        h = rng.choice([4, 8, 12, 18, 26, 44, 70])
        if rng.random() < .55:
            big = rng.random() < .25
            shift(y, min(h, H - y), rng.choice([-1, 1]) * rng.randint(38, 78) if big else rng.randint(-24, 24), rng.randint(8, 30))
        else:
            shift(y, min(h, H - y), 0, 5)
        y += h
    # displaced macroblocks
    for _ in range(170):
        s = rng.choice([16, 32])
        w, h = s * rng.randint(1, 7), s * rng.randint(1, 2)
        x = rng.choice([rng.randint(P - 30, P + 150), rng.randint(P + W - 150 - w, P + W + 30 - w)])
        x = max(0, min(W2 - w, x))
        y = rng.randint(0, H - h)
        sx = max(0, min(W2 - w, x + rng.randint(-90, 90)))
        sy = max(0, min(H - h, y + rng.randint(-60, 60)))
        b = g[sy:sy + h, sx:sx + w].copy()
        m = rng.random()
        if m < .22:
            b[:, :, :3] = b[:, :, :3][:, :, [1, 2, 0]]
        elif m < .34:
            b[:, :, :3] = (b[:, :, :3] // 64) * 80
        g[y:y + h, x:x + w] = b
    # dragged pixels
    for _ in range(46):
        h = rng.randint(2, 16)
        y = rng.randint(0, H - h)
        length = rng.randint(60, 240)
        left = rng.random() < .5
        x = rng.randint(P + 40, P + 120) if left else rng.randint(P + W - 120, P + W - 40)
        col = g[y:y + h, x:x + 1].copy()
        if left:
            g[y:y + h, max(0, x - length):x] = col
        else:
            g[y:y + h, x:min(W2, x + length)] = col
    # solid bars (BGRA)
    for _ in range(34):
        w, h = rng.randint(30, 260), rng.choice([2, 3, 5, 8, 14])
        y = rng.randint(0, H - h)
        x = rng.choice([rng.randint(0, P + 90), rng.randint(P + W - 90 - w, W2 - w)])
        x = max(0, min(W2 - w, x))
        g[y:y + h, x:x + w] = rng.choice([(240, 255, 0, 255), (170, 0, 255, 255), (255, 255, 255, 255), (255, 60, 40, 255), (60, 255, 90, 255), (0, 0, 0, 255)])
    g[::4, :, :3] = (g[::4, :, :3] * .7).astype(np.uint8)

    mask = np.zeros((H, W2), np.float32)
    plates(mask)
    mask = cv2.GaussianBlur(mask, (0, 0), 1.5)[..., None]
    return (g * (1 - mask) + base * mask).astype(np.uint8)


def poly(mask, points):
    cv2.fillPoly(mask, [np.array(points, np.int32) + [P, 0]], 1.0)


def box(mask, x0, y0, x1, y1):
    cv2.rectangle(mask, (P + x0, y0), (P + x1, y1), 1.0, -1)


def classic_plates(mask):
    poly(mask, [(135, 95), (180, 66), (845, 66), (890, 95), (850, 148), (175, 148)])
    poly(mask, [(276, 1026), (318, 988), (712, 988), (752, 1026), (712, 1074), (318, 1074)])
    box(mask, 90, 1086, 936, 1266)
    for cx in (168, 452, 742):
        cv2.circle(mask, (P + cx, 1377), 70, 1.0, -1)
        box(mask, cx, 1335, cx + 155, 1420)


def deck_plates(mask):
    H = mask.shape[0]
    for x, y, w, h in ((14.4, 3, 71.2, 6.1), (32, 64.7, 36, 4.2), (10.8, 70.4, 78.4, 11.7), (12, 85.5, 76, 9)):
        box(mask, int(W * x / 100), int(H * y / 100), int(W * (x + w) / 100), int(H * (y + h) / 100))


def save(name, im, width, height):
    cv2.imwrite(str(IMG / name), cv2.resize(im, (width, height), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 88])


# classic frame (the transparency comes from the plain frame shape shared by all colours)
card = cv2.resize(cv2.imread(str(SRC / 'templates' / 'pink.png')), (W, 1536), interpolation=cv2.INTER_CUBIC)
alpha = cv2.resize(cv2.imread(str(IMG / 'frame_m.webp'), cv2.IMREAD_UNCHANGED)[:, :, 3], (W, 1536))
card = np.dstack([card * (alpha[..., None] > 0), alpha]).astype(np.uint8)
full = glitch(card, classic_plates)
save('frame_p.webp', full, 740, 960)
# small card: three horizontal strips, like the other colours
small = np.vstack([full[a:b, 24:W + 2 * P - 24] for a, b in ((24, 44), (150, 985), (1290, 1514))])
save('small_p.webp', small, 568, 540)

# deck mode: build_deck.py writes deck-robots.png, here it is glitched
card = cv2.imread(str(SRC / 'templates' / 'deck-robots.png'))
alpha = cv2.resize(cv2.imread(str(IMG / 'deck_m.webp'), cv2.IMREAD_UNCHANGED)[:, :, 3], (card.shape[1], card.shape[0]))
card = cv2.resize(np.dstack([card, alpha]), (W, 1536), interpolation=cv2.INTER_CUBIC)
full = glitch(card, deck_plates)
save('deck_p.webp', full, 740, 960)
k = 1536 / 1248
small = np.vstack([full[0:round(800 * k)], full[round(1062 * k):]])
save('deck_p_sm.webp', small, 481, 493)
