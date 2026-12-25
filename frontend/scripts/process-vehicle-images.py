
from pathlib import Path
from PIL import Image
from rembg import remove, new_session

# Project directories

ROOT = Path(__file__).resolve().parent.parent

INPUT = ROOT / "data/image-candidates"

TRANSPARENT = ROOT / "data/transparent-vehicles"

OUTPUT = ROOT / "data/processed-vehicles"

TRANSPARENT.mkdir(parents=True, exist_ok=True)
OUTPUT.mkdir(parents=True, exist_ok=True)

# Output dimensions

WIDTH = 1280
HEIGHT = 720

# Load AI segmentation model

print("Loading AI background removal model...")

session = new_session("u2net")

# Generate premium studio background

def create_background():

    background = Image.new(
        "RGB",
        (WIDTH, HEIGHT)
    )

    pixels = background.load()

    for y in range(HEIGHT):

        for x in range(WIDTH):

            distance = (
                ((x - WIDTH / 2) / (WIDTH / 2)) ** 2
                +
                ((y - HEIGHT * 0.55) / (HEIGHT / 2)) ** 2
            ) ** 0.5

            glow = max(0, 1 - distance)

            shade = int(8 + 30 * glow)

            pixels[x, y] = (
                shade,
                shade,
                shade + 2
            )

    return background


background = create_background()


def process_vehicle(path):

    destination = OUTPUT / path.name

    if destination.exists():

        print(f"[EXISTS] {path.stem}")

        return "skipped"

    # Load original image

    with Image.open(path) as source:

        original = source.convert("RGBA")

    # AI background removal

    vehicle = remove(
        original,
        session=session
    ).convert("RGBA")

    # Remove unnecessary transparent margins

    bounding_box = vehicle.getchannel("A").getbbox()

    if not bounding_box:

        raise ValueError("No foreground detected")

    vehicle = vehicle.crop(bounding_box)

    # Save transparent vehicle asset

    vehicle.save(
        TRANSPARENT / f"{path.stem}.png"
    )

    # Resize while maintaining aspect ratio

    vehicle.thumbnail(
        (
            int(WIDTH * 0.85),
            int(HEIGHT * 0.78)
        ),
        Image.Resampling.LANCZOS
    )

    # Position vehicle on canvas

    x = (WIDTH - vehicle.width) // 2

    y = int(HEIGHT * 0.88) - vehicle.height

    canvas = background.copy().convert("RGBA")

    canvas.alpha_composite(
        vehicle,
        (x, y)
    )

    # Export optimized WebP

    canvas.convert("RGB").save(
        destination,
        "WEBP",
        quality=88,
        method=6
    )

    print(f"[PROCESSED] {path.stem}")

    return "success"


images = sorted(INPUT.glob("*.webp"))

results = {
    "success": 0,
    "failed": 0,
    "skipped": 0
}

print("=" * 50)
print("AUTOMOTIVE AI - IMAGE PROCESSING ENGINE")
print(f"Images detected: {len(images)}")
print("=" * 50)

for index, path in enumerate(images, 1):

    print(f"\n[{index}/{len(images)}]")

    try:

        result = process_vehicle(path)

        results[result] += 1

    except Exception as error:

        print(f"[FAILED] {path.stem}: {error}")

        results["failed"] += 1

print("\n" + "=" * 50)

print(f"Processed: {results['success']}")
print(f"Failed: {results['failed']}")
print(f"Skipped: {results['skipped']}")

print("=" * 50)
