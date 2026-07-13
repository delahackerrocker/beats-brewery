from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


CANVAS_SIZE = 1024
BACKGROUND = "#1d1022"
GOLD = "#d6a84f"
GOLD_LIGHT = "#f0cf83"
PURPLE_LINE = "#4b2757"


def load_font(size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        Path("C:/Windows/Fonts/georgiab.ttf"),
        Path("C:/Windows/Fonts/timesbd.ttf"),
    ]

    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)

    return ImageFont.load_default(size=size)


def create_favicon() -> Image.Image:
    image = Image.new("RGBA", (CANVAS_SIZE, CANVAS_SIZE), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)

    draw.rounded_rectangle(
        (34, 34, CANVAS_SIZE - 34, CANVAS_SIZE - 34),
        radius=210,
        fill=BACKGROUND,
        outline=GOLD,
        width=34,
    )

    for inset, width in ((118, 12), (176, 8), (234, 6)):
        draw.ellipse(
            (inset, inset, CANVAS_SIZE - inset, CANVAS_SIZE - inset),
            outline=PURPLE_LINE,
            width=width,
        )

    font = load_font(640)
    monogram = "B"
    text_box = draw.textbbox((0, 0), monogram, font=font, stroke_width=2)
    text_width = text_box[2] - text_box[0]
    text_height = text_box[3] - text_box[1]
    text_position = (
        (CANVAS_SIZE - text_width) / 2,
        (CANVAS_SIZE - text_height) / 2 - text_box[1] - 8,
    )

    draw.text(
        text_position,
        monogram,
        font=font,
        fill=GOLD_LIGHT,
        stroke_width=3,
        stroke_fill=GOLD,
    )

    return image


output_path = Path(__file__).resolve().parents[1] / "src" / "app" / "favicon.ico"
output_path.parent.mkdir(parents=True, exist_ok=True)
favicon = create_favicon()
favicon.save(
    output_path,
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
)
print(f"Created {output_path}")
