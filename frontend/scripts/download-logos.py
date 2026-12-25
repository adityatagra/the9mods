
import urllib.request
import urllib.error
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

# Asset directory

ROOT = Path(__file__).resolve().parent.parent

OUTPUT_DIR = ROOT / "public" / "assets" / "brands"

OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Logo source

BASE_URL = (
    "https://raw.githubusercontent.com/"
    "filippofilip95/car-logos-dataset/"
    "master/logos/optimized/"
)

# Local filename : possible source filenames

BRANDS = {
    "maruti-suzuki": ["maruti-suzuki", "maruti", "suzuki"],
    "hyundai": ["hyundai"],
    "tata": ["tata"],
    "mahindra": ["mahindra"],
    "honda": ["honda"],
    "toyota": ["toyota"],
    "volkswagen": ["volkswagen"],
    "skoda": ["skoda"],
    "kia": ["kia"],
    "mg": ["mg"],
    "renault": ["renault"],
    "nissan": ["nissan"],
    "ford": ["ford"],
    "jeep": ["jeep"],
    "bmw": ["bmw"],
    "mercedes-benz": ["mercedes-benz", "mercedes"],
    "audi": ["audi"],
    "porsche": ["porsche"],
    "land-rover": ["land-rover"],
    "jaguar": ["jaguar"],
    "volvo": ["volvo"],
    "lexus": ["lexus"],
    "ferrari": ["ferrari"],
    "lamborghini": ["lamborghini"],
    "bentley": ["bentley"],
    "rolls-royce": ["rolls-royce"],
    "aston-martin": ["aston-martin"],
    "mclaren": ["mclaren"],
    "mini": ["mini"],
    "mitsubishi": ["mitsubishi"],
    "chevrolet": ["chevrolet"],
    "fiat": ["fiat"],
    "byd": ["byd"],
    "tesla": ["tesla"],
    "suzuki": ["suzuki"],
    "subaru": ["subaru"],
    "mazda": ["mazda"],
    "isuzu": ["isuzu"],
}


def download_logo(item):

    brand, candidates = item

    destination = OUTPUT_DIR / f"{brand}.png"

    if destination.exists():

        if destination.read_bytes().startswith(
            b"\x89PNG\r\n\x1a\n"
        ):
            print(f"[EXISTS] {brand}")
            return True

    for candidate in candidates:

        url = f"{BASE_URL}{candidate}.png"

        try:

            request = urllib.request.Request(
                url,
                headers={
                    "User-Agent": "AutomotiveAI/1.0"
                }
            )

            with urllib.request.urlopen(
                request,
                timeout=20
            ) as response:

                data = response.read()

            # Validate PNG file signature

            if not data.startswith(
                b"\x89PNG\r\n\x1a\n"
            ):
                continue

            destination.write_bytes(data)

            print(f"[SUCCESS] {brand}")

            return True

        except (OSError, urllib.error.URLError):

            continue

    print(f"[FAILED] {brand}")

    return False


print("=" * 50)
print("AUTOMOTIVE AI - BRAND ASSET DOWNLOADER")
print("=" * 50)

with ThreadPoolExecutor(max_workers=5) as executor:

    results = list(
        executor.map(download_logo, BRANDS.items())
    )

successful = sum(results)
failed = len(results) - successful

print("\n" + "=" * 50)
print(f"Total manufacturers: {len(BRANDS)}")
print(f"Successful: {successful}")
print(f"Failed: {failed}")
print(f"Saved to: {OUTPUT_DIR}")
print("=" * 50)
