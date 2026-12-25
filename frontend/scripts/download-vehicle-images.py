
import json
import time
import argparse
from pathlib import Path
from io import BytesIO

import requests
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent

CATALOGUE = ROOT / "data/vehicle-catalogue.json"

OUTPUT = ROOT / "data/image-candidates"

MANIFEST = ROOT / "data/vehicle-image-sources.json"

OUTPUT.mkdir(parents=True, exist_ok=True)

API = "https://commons.wikimedia.org/w/api.php"

session = requests.Session()

session.headers.update({
    "User-Agent": "AutomotiveAI-Catalogue/1.0 (local development)"
})

parser = argparse.ArgumentParser()

parser.add_argument("--limit", type=int, default=10)
parser.add_argument("--brand", type=str, default="")

args = parser.parse_args()

with open(CATALOGUE, encoding="utf-8") as file:
    vehicles = json.load(file)

if MANIFEST.exists():
    with open(MANIFEST, encoding="utf-8") as file:
        manifest = json.load(file)
else:
    manifest = {}


def save_manifest():
    MANIFEST.write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False),
        encoding="utf-8"
    )



def find_images(vehicle):

    brand = vehicle["manufacturer"]
    model = vehicle["model"]
    generation = vehicle["generation"]

    query = f'"{brand}" "{model}"'

    if generation == "G82":
        query += ' "G82"'

    params = {
        "action": "query",
        "generator": "search",
        "gsrsearch": query + " filetype:bitmap",
        "gsrnamespace": 6,
        "gsrlimit": 10,
        "prop": "imageinfo",
        "iiprop": "url|mime|extmetadata",
        "iiurlwidth": 1280,
        "format": "json",
        "maxlag": 5
    }

    max_retries = 5

    for attempt in range(max_retries):

        try:

            response = session.get(
                API,
                params=params,
                timeout=60
            )

            response.raise_for_status()

            result = response.json()

            if "error" in result:

                error = result["error"]
                error_code = error.get("code", "")

                if error_code in {
                    "cirrussearch-too-busy-error",
                    "maxlag",
                    "ratelimited",
                    "readonly"
                }:

                    if attempt == max_retries - 1:
                        raise RuntimeError(str(error))

                    wait_time = 15 * (2 ** attempt)

                    print(
                        f"[SERVER BUSY] "
                        f"Retry {attempt + 1}/{max_retries - 1} "
                        f"in {wait_time} seconds..."
                    )

                    time.sleep(wait_time)

                    continue

                raise RuntimeError(str(error))

            pages = result.get(
                "query", {}
            ).get("pages", {})

            return sorted(
                pages.values(),
                key=lambda page: page.get("index", 999)
            )

        except requests.HTTPError as error:

            status = error.response.status_code

            if status == 429:
                raise

            if status not in {500, 502, 503, 504}:
                raise

            if attempt == max_retries - 1:
                raise

            wait_time = 15 * (2 ** attempt)

            print(f"[HTTP {status}] Retrying in {wait_time}s")

            time.sleep(wait_time)

        except (
            requests.Timeout,
            requests.ConnectionError
        ):

            if attempt == max_retries - 1:
                raise

            wait_time = 15 * (2 ** attempt)

            print(f"[CONNECTION ERROR] Retrying in {wait_time}s")

            time.sleep(wait_time)

    return []



def download_vehicle(vehicle):

    vehicle_id = vehicle["id"]

    name = (
        f'{vehicle["manufacturer"]} '
        f'{vehicle["model"]}'
    )

    destination = OUTPUT / f"{vehicle_id}.webp"

    if vehicle.get("image"):
        print(f"[EXISTING IMAGE] {name}")
        return "skipped"

    if destination.exists() and vehicle_id in manifest:
        print(f"[EXISTS] {name}")
        return "skipped"

    candidates = find_images(vehicle)

    for candidate in candidates:

        info_list = candidate.get("imageinfo", [])

        if not info_list:
            continue

        info = info_list[0]

        metadata = info.get("extmetadata", {})

        license_name = metadata.get(
            "LicenseShortName", {}
        ).get("value", "")

        allowed = (
            license_name.startswith("CC BY ")
            or license_name.startswith("CC BY-SA ")
            or license_name in {
                "CC0",
                "Public domain"
            }
        )

        if not allowed:
            continue

        if info.get("mime") not in {
            "image/jpeg",
            "image/png",
            "image/webp"
        }:
            continue

        image_url = info.get("thumburl")

        if not image_url:
            continue

        try:

            response = session.get(
                image_url,
                timeout=30
            )

            response.raise_for_status()

            with Image.open(
                BytesIO(response.content)
            ) as source:

                image = ImageOps.exif_transpose(source)

                if image.width < 400 or image.height < 250:
                    continue

                image = image.convert("RGB")

                image.thumbnail(
                    (1280, 720),
                    Image.Resampling.LANCZOS
                )

                image.save(
                    destination,
                    "WEBP",
                    quality=85,
                    method=6
                )

            manifest[vehicle_id] = {
                "manufacturer": vehicle["manufacturer"],
                "model": vehicle["model"],
                "generation": vehicle["generation"],
                "candidate": str(destination.relative_to(ROOT)),
                "source_title": candidate.get("title"),
                "source_page": info.get("descriptionurl"),
                "original_url": info.get("url"),
                "license": license_name,
                "license_url": metadata.get(
                    "LicenseUrl", {}
                ).get("value"),
                "artist": metadata.get(
                    "Artist", {}
                ).get("value"),
                "changes": "Resized and converted to WebP",
                "approved": False
            }

            save_manifest()

            print(f"[CANDIDATE SAVED] {name}")

            return "success"

        except requests.HTTPError as error:

            if error.response is not None and \
               error.response.status_code == 429:
                raise

            continue

        except (OSError, requests.RequestException):
            continue

    print(f"[NOT FOUND] {name}")

    return "failed"


selected = [
    vehicle for vehicle in vehicles
    if (
        not args.brand
        or vehicle["manufacturer"].lower()
        == args.brand.lower()
    )
    and not vehicle.get("image")
    and not (
        (OUTPUT / f'{vehicle["id"]}.webp').exists()
        and vehicle["id"] in manifest
    )
]

if args.limit > 0:
    selected = selected[:args.limit]

results = {
    "success": 0,
    "failed": 0,
    "skipped": 0
}

print("=" * 50)
print("AUTOMOTIVE AI - VEHICLE IMAGE ENGINE")
print(f"Vehicles to process: {len(selected)}")
print("=" * 50)

for index, vehicle in enumerate(selected, 1):

    print(f"\n[{index}/{len(selected)}]")

    try:

        result = download_vehicle(vehicle)

        results[result] += 1

    except requests.HTTPError as error:

        print(f"[HTTP ERROR] {error}")

        results["failed"] += 1

        if error.response is not None and \
           error.response.status_code == 429:

            print("Rate limit reached. Stopping safely.")
            break

    except Exception as error:

        print(f"[ERROR] {error}")

        results["failed"] += 1

    time.sleep(10)

save_manifest()

print("\n" + "=" * 50)
print(f"Candidates saved: {results['success']}")
print(f"Failed: {results['failed']}")
print(f"Skipped: {results['skipped']}")
print(f"Source records: {len(manifest)}")
print("=" * 50)
