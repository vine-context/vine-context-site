#!/usr/bin/python3
"""Makes the site's artwork with an OpenAI image model.

Each picture is made once for the light theme, then the dark version is an edit
of the light one, so the two share a composition and can crossfade.

    /usr/bin/python3 scripts/generate-images.py <out-dir> [name ...]

Writes <out-dir>/<name>-light.png and <name>-dark.png (masters, not committed).
scripts/optimise-images.mjs turns them into the webp and avif files in
public/art/. The API key is read from the macOS Keychain (service
`openai-api-key`) and is never printed or written anywhere.

The model rarely draws all ten vines of the five-tile mesh. The published hero
had the last ones added afterwards: three by an edit of the first picture, and
one copied by hand from another stretch of vine.
"""
import base64
import json
import subprocess
import sys
import urllib.error
import urllib.request
import uuid
from pathlib import Path

# gpt-image-2 and later refuse a transparent background; 1.5 draws one.
MODEL = "gpt-image-1.5"
API = "https://api.openai.com/v1/images"

SUBJECT = (
    "A peer-to-peer mesh of five translucent rounded glass tiles floating in space, seen in a "
    "gentle isometric three-quarter view. Every tile carries a copy of the SAME small graph, "
    "drawn identically on each: round discs (claims) and a few diamond shapes (questions), "
    "joined by thin lines with small arrowheads. The tiles are connected directly to one "
    "another by slender growing vine tendrils with a few small leaves, forming a complete mesh: "
    "every tile is joined directly to each of the other four (ten vines), with no central hub "
    "and no server. Tiny beads of light travel along the tendrils between tiles. "
    "Composition: wide, airy, the mesh fills the "
    "frame with generous space between tiles, crisp edges, refined product-illustration "
    "quality, soft studio lighting, subtle depth of field. Absolutely no text, letters, "
    "numbers, logos, people, robots, brains or circuit boards."
)

PICTURES = {
    "hero": {
        "size": "1536x1024",
        "light": SUBJECT
        + " Palette for a LIGHT page: deep vine green (#1f7a46) lines and discs, fresh leaf "
        "green leaves, the diamonds in warm amber, glass tiles of pale frosted mint with soft "
        "shadows. Transparent background.",
        "dark": "Restyle this exact picture for a DARK page. Keep every tile, disc, diamond, line, "
        "tendril and leaf in exactly the same position and shape. Change only the colours and "
        "light: lines, discs and tendrils become luminous mint green (#7fd39d) that glows "
        "softly, the diamonds stay warm amber and glow, the glass tiles become dark smoked "
        "green glass with bright thin rims, shadows become faint glows. Transparent "
        "background. No text.",
    },
}


def key() -> str:
    out = subprocess.run(
        ["security", "find-generic-password", "-s", "openai-api-key", "-w"],
        capture_output=True, text=True, check=True,
    )
    return out.stdout.strip()


def call(req: urllib.request.Request) -> bytes:
    req.add_header("Authorization", "Bearer " + key())
    try:
        with urllib.request.urlopen(req, timeout=600) as res:
            body = json.load(res)
    except urllib.error.HTTPError as err:
        sys.exit(f"OpenAI said {err.code}: {err.read().decode()[:600]}")
    return base64.b64decode(body["data"][0]["b64_json"])


def generate(prompt: str, size: str) -> bytes:
    data = json.dumps({
        "model": MODEL, "prompt": prompt, "size": size, "quality": "high",
        "background": "transparent", "output_format": "png", "n": 1,
    }).encode()
    return call(urllib.request.Request(
        API + "/generations", data=data, headers={"Content-Type": "application/json"}))


def edit(image: bytes, prompt: str, size: str) -> bytes:
    boundary = uuid.uuid4().hex
    fields = {
        "model": MODEL, "prompt": prompt, "size": size, "quality": "high",
        "background": "transparent", "output_format": "png", "input_fidelity": "high",
    }
    parts = []
    for name, value in fields.items():
        parts.append(
            f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n'.encode())
    parts.append(
        f'--{boundary}\r\nContent-Disposition: form-data; name="image"; filename="in.png"\r\n'
        "Content-Type: image/png\r\n\r\n".encode() + image + b"\r\n")
    parts.append(f"--{boundary}--\r\n".encode())
    return call(urllib.request.Request(
        API + "/edits", data=b"".join(parts),
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"}))


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    for name in sys.argv[2:] or PICTURES:
        pic = PICTURES[name]
        light = out / f"{name}-light.png"
        if not light.exists():
            light.write_bytes(generate(pic["light"], pic["size"]))
            print("made", light)
        dark = out / f"{name}-dark.png"
        if not dark.exists():
            dark.write_bytes(edit(light.read_bytes(), pic["dark"], pic["size"]))
            print("made", dark)


if __name__ == "__main__":
    main()
