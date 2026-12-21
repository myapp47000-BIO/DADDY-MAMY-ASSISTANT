#!/usr/bin/env python3
"""Generate PWA icons for Rafiq Al-Musinn (pure Python, no dependencies)."""
import math
import os
import struct
import zlib

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "icons")
SS = 3  # supersampling factor per axis

BG_LIGHT = (23, 163, 141)   # #17a38d
BG_DARK = (9, 86, 75)       # #09564b
WHITE = (255, 255, 255)


def write_png(path, w, h, rgba):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    raw = bytearray()
    stride = w * 4
    for y in range(h):
        raw.append(0)
        raw.extend(rgba[y * stride:(y + 1) * stride])
    png = (b"\x89PNG\r\n\x1a\n"
           + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
           + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
           + chunk(b"IEND", b""))
    with open(path, "wb") as f:
        f.write(png)


def bg_color(u, v):
    """u, v in [0,1] canvas coords; diagonal gradient brighter at top-right."""
    t = 0.55 * (1.0 - u) + 0.45 * v
    t = max(0.0, min(1.0, t))
    return tuple(int(BG_LIGHT[i] + (BG_DARK[i] - BG_LIGHT[i]) * t) for i in range(3))


def capsule_dist(px, py, ax, ay, bx, by):
    vx, vy = bx - ax, by - ay
    wx, wy = px - ax, py - ay
    t = (wx * vx + wy * vy) / (vx * vx + vy * vy)
    t = max(0.0, min(1.0, t))
    dx, dy = px - (ax + t * vx), py - (ay + t * vy)
    return math.hypot(dx, dy)


def render(size, maskable):
    n = size * SS
    cx = n / 2.0
    cy = n / 2.0
    s = n * (0.235 if maskable else 0.293)
    cross_l = n * (0.075 if maskable else 0.088)
    cross_t = n * (0.025 if maskable else 0.029)
    corner_r = 0.225 * n

    buf = bytearray(n * n * 4)
    for iy in range(n):
        py = iy + 0.5
        v = py / n
        row = iy * n * 4
        for ix in range(n):
            px = ix + 0.5
            u = px / n
            # rounded-square mask (ignored for maskable)
            if not maskable:
                dx = max(abs(px - cx) - (cx - corner_r), 0.0)
                dy = max(abs(py - cy) - (cy - corner_r), 0.0)
                if dx * dx + dy * dy > corner_r * corner_r:
                    continue
            col = bg_color(u, v)
            # heart implicit equation
            hx = (px - cx) / s
            hy = (cy - py) / s + 0.08
            a = hx * hx + hy * hy - 1.0
            in_heart = a * a * a - hx * hx * hy * hy * hy <= 0.0
            if in_heart:
                # medical cross cut-out
                dh = capsule_dist(px, py, cx - (cross_l - cross_t), cy, cx + (cross_l - cross_t), cy)
                dv = capsule_dist(px, py, cx, cy - (cross_l - cross_t), cx, cy + (cross_l - cross_t))
                in_cross = min(dh, dv) <= cross_t
                if not in_cross:
                    col = WHITE
            o = row + ix * 4
            buf[o] = col[0]
            buf[o + 1] = col[1]
            buf[o + 2] = col[2]
            buf[o + 3] = 255

    # box-filter downsample with premultiplied alpha
    out = bytearray(size * size * 4)
    area = SS * SS
    for y in range(size):
        for x in range(size):
            r = g = b = al = 0
            for sy in range(SS):
                base = ((y * SS + sy) * n + x * SS) * 4
                for sx in range(SS):
                    o = base + sx * 4
                    alpha = buf[o + 3]
                    r += buf[o] * alpha
                    g += buf[o + 1] * alpha
                    b += buf[o + 2] * alpha
                    al += alpha
            o2 = (y * size + x) * 4
            if al:
                out[o2] = r // al
                out[o2 + 1] = g // al
                out[o2 + 2] = b // al
                out[o2 + 3] = al // area
            else:
                out[o2 + 3] = 0
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    targets = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-192.png", 192, True),
        ("icon-maskable-512.png", 512, True),
    ]
    for name, size, maskable in targets:
        rgba = render(size, maskable)
        path = os.path.join(OUT, name)
        write_png(path, size, size, rgba)
        print("generated", os.path.normpath(path), f"{size}x{size}", "maskable" if maskable else "any")


if __name__ == "__main__":
    main()
