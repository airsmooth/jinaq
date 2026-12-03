"""Prepare standalone static hosting; keep the source PDFs untouched.
Requires pypdf and Pillow. Run from the repository root.
"""
from pathlib import Path
from shutil import copy2, copytree
import json, hashlib
from pypdf import PdfReader, PdfWriter
from PIL import Image

root = Path(__file__).resolve().parent.parent
out = root / '.cloudflare-build'
public = out / 'public'
public.mkdir(parents=True, exist_ok=True)
for name in ['index.html', 'app.js', 'style.css', 'favicon.svg']:
    if (root / name).exists():
        copy2(root / name, public / name)
copytree(root / 'assets', public / 'assets', dirs_exist_ok=True)
(public / 'materials').mkdir(exist_ok=True)
sizes = {}
for source in (root / 'materials').glob('*.pdf'):
    target = public / 'materials' / source.name
    if source.stat().st_size > 25 * 1024 * 1024:
        writer = PdfWriter(clone_from=source)
        for page in writer.pages:
            for pdf_image in page.images:
                image = pdf_image.image.convert('RGB')
                image.thumbnail((2400, 2400), Image.Resampling.LANCZOS)
                pdf_image.replace(image, quality=85, optimize=True)
        with target.open('wb') as output:
            writer.write(output)
    else:
        copy2(source, target)
    assert len(PdfReader(source).pages) == len(PdfReader(target).pages)
    assert target.stat().st_size < 25 * 1024 * 1024, str(target)
    sizes[source.name] = target.stat().st_size
    print(f'{source.name}: {sizes[source.name]} bytes, pages preserved', flush=True)

app = (public / 'app.js').read_text(encoding='utf8')
import re
for filename, size in sizes.items():
    pattern = r'("file":"materials/' + re.escape(filename) + r'".*?"fileSize":")[^"]+'
    label = f'{size / 1024 / 1024:.1f}'.replace('.', ',') + ' МБ'
    app = re.sub(pattern, lambda m: m.group(1) + label, app)
app = app.replace('Оригинальный PDF прикреплён.', 'PDF прикреплён.').replace('рукописный конспект</p>', 'рукописный конспект · веб-версия PDF</p>')
(public / 'app.js').write_text(app, encoding='utf8')
manifest = {}
for file in sorted(public.rglob('*')):
    if file.is_file():
        data = file.read_bytes()
        manifest['/' + file.relative_to(public).as_posix()] = {'hash':hashlib.sha256(data).hexdigest()[:32], 'size':len(data)}
(out / 'manifest.json').write_text(json.dumps(manifest), encoding='utf8')
print(f'Built {len(manifest)} assets in {public}', flush=True)
