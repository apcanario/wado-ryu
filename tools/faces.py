"""The three faces with axes, without the outlines that the page never asks for: tests/front/outside/ (the files of Google) -> src/fonts/.

  pip install fonttools==4.69.1 brotli==1.2.1 && python3 tools/faces.py

A face with axes keeps the changes of its outlines in packets, one for each region of the axes. A packet of a region where the page never goes is taken out;
all else stays as it is, number for number. (The instancer of fontTools rounds what it keeps, and that moves edges by parts of a pixel: tried and left on 25 December 2026.)
After a run put the sums that it prints into tests/faces.test.mjs.
"""
import hashlib
from pathlib import Path

from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
light = lambda region: set(region) == {'wght'} and region['wght'][1] < 0  # the weights under 400
heavy = lambda region: set(region) == {'wght'} and region['wght'][1] > 0
FACES = {
    'material-symbols-rounded.woff2': light,  # index.html asks for one form: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24. All but the weight are the middle of their axis
    'rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K4.woff2': heavy,  # text.css names the weights 400, 500, 700 and 800
    'rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu6-K6h9Q.woff2': heavy,
}

for name, asked in FACES.items():
    face = TTFont(ROOT / 'tests/front/outside' / name, recalcTimestamp=False, recalcBBoxes=False)  # a box that is calculated again moves a letter
    changes = face['gvar'].variations
    for glyph in changes:
        changes[glyph] = [packet for packet in changes[glyph] if asked(packet.axes)]
    face.flavor = 'woff2'
    face.save(ROOT / 'src/fonts' / name)
    data = (ROOT / 'src/fonts' / name).read_bytes()
    print(name, len(data), hashlib.sha256(data).hexdigest())
