"""
Generate VETA marble soap product images using Pillow.
Produces realistic-looking marble-textured square soap bars.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import random
import math
import os
import sys

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')

def ensure_dir(path):
    os.makedirs(path, exist_ok=True)

def marble_texture(img, base_color, vein_color, num_veins=8, seed=42):
    """Add marble veins to an image."""
    rng = random.Random(seed)
    draw = ImageDraw.Draw(img)
    w, h = img.size

    for _ in range(num_veins):
        x0 = rng.randint(-w // 4, w + w // 4)
        y0 = rng.randint(-h // 4, h + h // 4)
        x1 = rng.randint(-w // 4, w + w // 4)
        y1 = rng.randint(-h // 4, h + h // 4)

        # Bezier-like curve via multiple segments
        cx = rng.randint(0, w)
        cy = rng.randint(0, h)

        points = []
        for t_step in range(60):
            t = t_step / 59
            # Quadratic bezier
            bx = (1-t)**2 * x0 + 2*(1-t)*t * cx + t**2 * x1
            by = (1-t)**2 * y0 + 2*(1-t)*t * cy + t**2 * y1
            points.append((int(bx), int(by)))

        alpha = rng.randint(40, 120)
        width = rng.randint(1, 3)
        r, g, b = vein_color

        for i in range(len(points) - 1):
            draw.line([points[i], points[i+1]], fill=(r, g, b, alpha), width=width)

    return img

def generate_soap_product(
    size=(800, 800),
    base_color=(246, 244, 238),
    vein_color=(168, 163, 155),
    accent_color=None,
    num_veins=10,
    seed=42,
    label="VETA",
    label_color=(171, 163, 153),
):
    """Generate a square marble soap product image."""
    w, h = size
    img = Image.new('RGBA', size, base_color + (255,))

    # Base marble texture
    img = marble_texture(img, base_color, vein_color, num_veins=num_veins, seed=seed)

    # Add secondary fine veins
    fine_vein = tuple(max(0, c - 20) for c in vein_color)
    img = marble_texture(img, base_color, fine_vein, num_veins=num_veins + 4, seed=seed + 100)

    # Flatten to RGB
    bg = Image.new('RGB', size, base_color)
    bg.paste(img, mask=img.split()[3])
    img = bg

    # Subtle blur for realism
    img = img.filter(ImageFilter.GaussianBlur(radius=0.4))

    # Add subtle shadow at edges (soap block depth)
    draw = ImageDraw.Draw(img)
    edge = 18
    # Top-left highlight
    for i in range(edge):
        alpha = int(255 * (1 - i / edge) * 0.08)
        draw.rectangle([i, i, w - i, h - i], outline=(255, 255, 255))
    # Bottom-right shadow
    for i in range(edge):
        alpha = int(255 * (1 - i / edge) * 0.12)
        draw.rectangle([i, i, w - i, h - i], outline=(0, 0, 0))

    # VETA debossed-style label — centered
    try:
        from PIL import ImageFont
        font_paths = [
            "C:/Windows/Fonts/Georgia.ttf",
            "C:/Windows/Fonts/times.ttf",
            "/System/Library/Fonts/Supplemental/Georgia.ttf",
        ]
        font = None
        for fp in font_paths:
            if os.path.exists(fp):
                font = ImageFont.truetype(fp, size=int(w * 0.075))
                break
        if font is None:
            font = ImageFont.load_default()
    except Exception:
        font = ImageFont.load_default()

    # Draw label with subtle debossed effect
    lx, ly = w // 2, h // 2
    text = label
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = lx - tw // 2
    ty = ly - th // 2 + int(h * 0.05)

    # Shadow (debossed look)
    draw.text((tx + 1, ty + 1), text, fill=tuple(max(0, c - 30) for c in label_color), font=font)
    draw.text((tx - 1, ty - 1), text, fill=tuple(min(255, c + 30) for c in label_color), font=font)
    draw.text((tx, ty), text, fill=label_color, font=font)

    # Slight brightness variation
    enhancer = ImageEnhance.Brightness(img)
    img = enhancer.enhance(0.96)

    return img


def generate_lifestyle(
    size=(1200, 900),
    bg_color=(246, 244, 238),
    soap_colors=None,
    seed=42,
):
    """Generate a lifestyle / collection image with multiple soaps."""
    if soap_colors is None:
        soap_colors = [
            ((246, 244, 238), (168, 163, 155)),
            ((27, 27, 25), (200, 200, 200)),
            ((205, 187, 159), (171, 140, 110)),
        ]

    w, h = size
    img = Image.new('RGB', size, bg_color)
    draw = ImageDraw.Draw(img)

    # Surface gradient
    for y in range(h):
        t = y / h
        r = int(bg_color[0] * (1 - t * 0.05))
        g = int(bg_color[1] * (1 - t * 0.05))
        b = int(bg_color[2] * (1 - t * 0.05))
        draw.line([(0, y), (w, y)], fill=(r, g, b))

    # Place soaps
    soap_size = int(min(w, h) * 0.25)
    positions = [
        (int(w * 0.18), int(h * 0.35)),
        (int(w * 0.5), int(h * 0.28)),
        (int(w * 0.80), int(h * 0.38)),
    ]

    for i, (pos, (bc, vc)) in enumerate(zip(positions, soap_colors)):
        soap = generate_soap_product(
            size=(soap_size, soap_size),
            base_color=bc,
            vein_color=vc,
            seed=seed + i * 50,
        )
        # Rotate slightly
        angle = [-8, 4, -5][i % 3]
        soap = soap.rotate(angle, expand=True, fillcolor=bg_color)
        px, py = pos
        px -= soap.width // 2
        py -= soap.height // 2
        img.paste(soap, (px, py))

    return img


def generate_gift_set(
    size=(1200, 900),
    bg_color=(239, 231, 218),
    soap_colors=None,
    seed=42,
):
    """Generate a gift set image with box + soaps."""
    return generate_lifestyle(size=size, bg_color=bg_color, soap_colors=soap_colors, seed=seed)


PRODUCTS = [
    {
        'slug': 'calacatta-neroli',
        'name': 'VETA',
        'base': (232, 221, 200),
        'vein': (205, 187, 159),
        'veins': 9,
        'seed': 11,
    },
    {
        'slug': 'nero-marquina-cedar',
        'name': 'VETA',
        'base': (27, 27, 25),
        'vein': (200, 200, 195),
        'veins': 12,
        'seed': 22,
        'label_color': (80, 80, 78),
    },
    {
        'slug': 'verde-alpi-fig-leaf',
        'name': 'VETA',
        'base': (62, 85, 68),
        'vein': (140, 168, 142),
        'veins': 10,
        'seed': 33,
        'label_color': (90, 110, 90),
    },
    {
        'slug': 'rosa-portugues-peony',
        'name': 'VETA',
        'base': (214, 164, 155),
        'vein': (190, 140, 135),
        'veins': 8,
        'seed': 44,
        'label_color': (160, 110, 105),
    },
    {
        'slug': 'travertino-cotton',
        'name': 'VETA',
        'base': (205, 187, 159),
        'vein': (180, 165, 140),
        'veins': 11,
        'seed': 55,
    },
    {
        'slug': 'emperador-amber',
        'name': 'VETA',
        'base': (107, 75, 54),
        'vein': (162, 128, 98),
        'veins': 9,
        'seed': 66,
        'label_color': (80, 55, 40),
    },
    {
        'slug': 'onyx-honey-tonka',
        'name': 'VETA',
        'base': (216, 180, 111),
        'vein': (180, 145, 80),
        'veins': 7,
        'seed': 77,
        'label_color': (140, 110, 60),
    },
    {
        'slug': 'rojo-alicante-geranium',
        'name': 'VETA',
        'base': (143, 64, 54),
        'vein': (190, 110, 100),
        'veins': 10,
        'seed': 88,
        'label_color': (100, 45, 38),
    },
    {
        'slug': 'arabescato-jasmine',
        'name': 'VETA',
        'base': (240, 236, 226),
        'vein': (195, 188, 175),
        'veins': 14,
        'seed': 99,
    },
]

GIFT_SETS = [
    {
        'slug': 'botanical-set',
        'bg': (225, 235, 222),
        'soaps': [
            ((62, 85, 68), (140, 168, 142)),
            ((214, 164, 155), (190, 140, 135)),
            ((240, 236, 226), (195, 188, 175)),
        ],
        'seed': 201,
    },
    {
        'slug': 'warm-stone-set',
        'bg': (239, 231, 218),
        'soaps': [
            ((27, 27, 25), (200, 200, 195)),
            ((107, 75, 54), (162, 128, 98)),
            ((216, 180, 111), (180, 145, 80)),
        ],
        'seed': 202,
    },
    {
        'slug': 'discovery-set',
        'bg': (246, 244, 238),
        'soaps': [
            ((246, 244, 238), (168, 163, 155)),
            ((232, 221, 200), (205, 187, 159)),
            ((27, 27, 25), (200, 200, 195)),
        ],
        'seed': 203,
    },
    {
        'slug': 'complete-stone-ritual',
        'bg': (205, 187, 159),
        'soaps': [
            ((246, 244, 238), (168, 163, 155)),
            ((27, 27, 25), (200, 200, 195)),
            ((205, 187, 159), (180, 165, 140)),
        ],
        'seed': 204,
    },
]

EXTRA_LIFESTYLE = [
    {
        'out': 'lifestyle/hotel-boutique.jpg',
        'bg': (240, 235, 225),
        'soaps': [
            ((246, 244, 238), (168, 163, 155)),
            ((205, 187, 159), (180, 165, 140)),
        ],
        'seed': 301,
    },
    {
        'out': 'lifestyle/scent-guide.jpg',
        'bg': (238, 234, 225),
        'soaps': [
            ((246, 244, 238), (168, 163, 155)),
            ((62, 85, 68), (140, 168, 142)),
            ((216, 180, 111), (180, 145, 80)),
        ],
        'seed': 302,
    },
    {
        'out': 'lifestyle/ingredients-hero.jpg',
        'bg': (245, 241, 230),
        'soaps': [
            ((246, 244, 238), (168, 163, 155)),
            ((205, 187, 159), (180, 165, 140)),
        ],
        'seed': 303,
    },
]

def main():
    print("Generating VETA product images...")

    prod_dir = os.path.join(OUTPUT_DIR, 'products')
    ensure_dir(prod_dir)

    for p in PRODUCTS:
        for view_num in range(1, 4):
            out_path = os.path.join(prod_dir, f"{p['slug']}-{view_num:02d}.jpg")
            if os.path.exists(out_path):
                print(f"  skip (exists): {p['slug']}-{view_num:02d}.jpg")
                continue

            seed_offset = (view_num - 1) * 200
            label_color = p.get('label_color', (171, 163, 153))

            img = generate_soap_product(
                size=(800, 800),
                base_color=p['base'],
                vein_color=p['vein'],
                num_veins=p['veins'],
                seed=p['seed'] + seed_offset,
                label=p['name'],
                label_color=label_color,
            )
            img.convert('RGB').save(out_path, 'JPEG', quality=92)
            print(f"  ok {p['slug']}-{view_num:02d}.jpg")

    print("\nGenerating gift set images...")
    gift_dir = os.path.join(OUTPUT_DIR, 'gift-sets')
    ensure_dir(gift_dir)

    for gs in GIFT_SETS:
        out_path = os.path.join(gift_dir, f"{gs['slug']}.jpg")
        if os.path.exists(out_path):
            print(f"  skip (exists): {gs['slug']}.jpg")
            continue

        soap_colors_filtered = gs['soaps'][:3]
        img = generate_gift_set(
            bg_color=gs['bg'],
            soap_colors=soap_colors_filtered,
            seed=gs['seed'],
        )
        img.save(out_path, 'JPEG', quality=92)
        print(f"  ok {gs['slug']}.jpg")

    print("\nGenerating extra lifestyle images...")
    for extra in EXTRA_LIFESTYLE:
        out_path = os.path.join(OUTPUT_DIR, extra['out'])
        ensure_dir(os.path.dirname(out_path))
        if os.path.exists(out_path):
            print(f"  skip (exists): {extra['out']}")
            continue

        soap_colors_filtered = extra['soaps'][:3]
        img = generate_lifestyle(
            bg_color=extra['bg'],
            soap_colors=soap_colors_filtered,
            seed=extra['seed'],
        )
        img.save(out_path, 'JPEG', quality=92)
        print(f"  ok {extra['out']}")

    print("\nDone.")

if __name__ == '__main__':
    main()
