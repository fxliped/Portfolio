"""Regenerate public/portrait-crop.jpg from the source photo.

Run after replacing the source:

    uv run --with pillow python scripts/portrait.py

Two reasons this is a script and not a one-off shell command. The crop parameters
need to be recorded somewhere so the same framing can be reproduced, and some
source photos need part of the frame blurred before the file is ever published.

The source lives OUTSIDE public/ and is gitignored. public/ is served verbatim, so
a source photo in there is a full-resolution image at a guessable URL, and in a
public repo it is also browsable on GitHub. Only the cropped derivative ships.
"""

from PIL import Image, ImageDraw, ImageFilter, ImageOps

SRC = "photos/portrait-source.jpeg"
OUT = "public/portrait-crop.jpg"
SIZE = 900
QUALITY = 80

# Square crop: centre point as a fraction of the frame, side as a fraction of the
# short edge. FOCUS_Y sits below the face so the head keeps its headroom.
FOCUS_X, FOCUS_Y, ZOOM = 0.50, 0.530, 0.84

# Regions to blur before publishing, each a polygon in fractions of the output.
# Empty means nothing to hide. The previous source had a whiteboard carrying a
# legible architecture diagram; a polygon rather than a rectangle let the feathered
# edge stop short of his shoulder instead of softening it along with the board.
#
# BLUR is the value to re-check if a region is added. At 4 nothing was readable even
# zoomed 3x into this 900px file, and the page renders it at 352px. Below about 3,
# individual words start to come back.
REDACT: list[list[tuple[float, float]]] = []
BLUR = 4
FEATHER = 16

# exif_transpose because phone files carry an orientation flag. Baking the rotation
# in keeps it out of the browser's hands.
src = ImageOps.exif_transpose(Image.open(SRC)).convert("RGB")
side = min(src.size) * ZOOM
left = max(0, min(src.width - side, FOCUS_X * src.width - side / 2))
top = max(0, min(src.height - side, FOCUS_Y * src.height - side / 2))
im = src.crop((int(left), int(top), int(left + side), int(top + side)))
im = im.resize((SIZE, SIZE), Image.LANCZOS)

if REDACT:
    mask = Image.new("L", im.size, 0)
    draw = ImageDraw.Draw(mask)
    for poly in REDACT:
        draw.polygon([(x * SIZE, y * SIZE) for x, y in poly], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(FEATHER))
    im = Image.composite(im.filter(ImageFilter.GaussianBlur(BLUR)), im, mask)

im.save(OUT, quality=QUALITY, optimize=True)
print(f"wrote {OUT} from {SRC}")
