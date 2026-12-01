#!/usr/bin/env python3
"""Small live demo; outputs are analyses, not independent historical attestations."""
import argparse
import hashlib
import json
from pathlib import Path
import sys

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--engine', type=Path, default=Path(__file__).resolve().parents[2] / 'nhe-enga')
parser.add_argument('--output', type=Path)
args = parser.parse_args()
for package in ('tupi', 'pydicate'):
    sys.path.insert(0, str(args.engine.resolve() / package))
from pydicate.lang.tupilang.pos import Noun, Pronoun

we_ex = Pronoun('1ppe', 'we (exclusive)')
father = Noun('uba', definition='(t); father')
rows = []
for label, obj, expected in [
    ('possessed nominal', we_ex * father, 'oré ruba'),
    ('vocative', (we_ex * father).voc(), 'oré rub'),
]:
    surface = obj.eval()
    if surface != expected:
        raise ValueError(f'{label}: expected {expected!r}; got {surface!r}')
    rows.append({'analysis': label, 'surface': surface, 'annotated': obj.eval(annotated=True)})
files = {}
for module in list(sys.modules.values()):
    raw = getattr(module, '__file__', None)
    if raw:
        path = Path(raw).resolve()
        if path.suffix == '.py' and path.is_relative_to(args.engine.resolve()):
            files[str(path.relative_to(args.engine.resolve()))] = hashlib.sha256(path.read_bytes()).hexdigest()
report = {'scope': 'Two controlled outputs; not corpus-wide validation', 'results': rows, 'imported_sha256': dict(sorted(files.items()))}
serial = json.dumps(report, ensure_ascii=False, indent=2) + '\n'
if args.output:
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(serial)
print('\n'.join(f"{row['analysis']}: {row['surface']}\n{row['annotated']}" for row in rows))
