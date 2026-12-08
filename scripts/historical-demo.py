#!/usr/bin/env python3
"""Reproduce the Yale talk's bounded examples without editing sibling repositories."""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import sys

sys.dont_write_bytecode = True
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
engine = root.parent / 'nhe-enga'
corpus = root.parent / 'oldtupicorpus'
for path in (engine / 'pydicate', engine / 'tupi', corpus):
    sys.path.insert(0, str(path))
from historic.lexicon import load_lexicon
from pydicate.lang.tupilang.pos import Noun
from tupi import TupiAntigo
lex = load_lexicon()
globals().update({k: lex[k] for k in ('oré', 'supé', 'tuba', 'mo', 'eté', 'pyra', 'moeté')})
rows = []
for label, expression, expected in [
    ('dative, selected variant', (oré * supé).var(1), 'orébe'),
    ('dative, alternative variant', oré * supé, 'orébo'),
    ('possessed nominal', oré * tuba, 'oré ruba'),
    ('vocative', (oré * tuba).voc(), 'oré rub'),
    ('vowel-final control', Noun('abá', definition='person').voc(), 'abá'),
    ('decomposed patient nominalization', pyra * (mo * eté), 'imoetepyra'),
    ('lexical patient nominalization', pyra * moeté, 'imoetepyra'),
]:
    surface = expression.eval()
    assert surface == expected, (label, surface, expected)
    rows.append({'case': label, 'surface': surface, 'annotations': expression.eval(annotated=True)})
assert rows[-1]['annotations'] != rows[-2]['annotations']
assert rows[0]['annotations'] == 'oré[PATIENT_PREFIX:1ppe]be[POSTPOSITION:DATIVE]'
source = corpus / 'historic/araujo_catecismo_1686.tu.py'
spec = importlib.util.spec_from_file_location('yale_araujo_demo', source)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
sentence = module.l[6]
assert sentence.eval() == "oré rembi'u 'ara îabi'õndûara eîme'eng kori orébe"
rows.append({'case': 'Araújo 1686, printed p. 2, bread request', 'surface': sentence.eval(), 'annotations': sentence.eval(annotated=True)})
mapper = TupiAntigo()
word = 'îagûara'
orthographies = {'working': word, 'Potiguara mapping': mapper.map_orthography(word, 'POTIGUARA'), 'Olivença mapping': mapper.map_orthography(word, 'TUPINAMBA')}
assert list(orthographies.values()) == ['îagûara', 'iaguara', 'îawara']
clause_orthographies = {
    'working': sentence.eval(),
    'Potiguara mapping': mapper.map_orthography(sentence.eval(), 'POTIGUARA'),
    'Olivença mapping': mapper.map_orthography(sentence.eval(), 'TUPINAMBA'),
}
assert list(clause_orthographies.values()) == [
    "oré rembi'u 'ara îabi'õndûara eîme'eng kori orébe",
    "oré rembi'u 'ara iabi'õnduara eime'eng kori orébe",
    "oré rembi'u 'ara îabi'õndwara eîme'eng kori orébe",
]
files = {}
for loaded in list(sys.modules.values()):
    raw = getattr(loaded, '__file__', None)
    if raw:
        path = Path(raw).resolve()
        if path.suffix == '.py' and any(path.is_relative_to(p) for p in (engine, corpus)):
            files[str(path.relative_to(root.parent))] = hashlib.sha256(path.read_bytes()).hexdigest()
report = {'date': '2026-12-07', 'scope': 'Eight controlled outputs, literal dative annotations, and word/clause orthographic mappings; not independent linguistic adjudication or corpus coverage', 'cases': rows, 'orthography': orthographies, 'clause_orthography': clause_orthographies, 'imported_sha256': dict(sorted(files.items()))}
if args.output:
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
for row in rows:
    print(row['case'] + ': ' + row['surface'])
print('Same output, different annotations:', rows[-2]['annotations'] != rows[-3]['annotations'])
print('Orthographic renderings:', orthographies)
print('Full-clause renderings:', clause_orthographies)
