# Author's coastal map and pindaíba — 6 December 2026

## Map selected

Copied **`/Users/kian/code/latex/mestrado/rendtrans.png`** unchanged to **`public/assets/december-2026/portuguese/coastal-distribution-kian.png`**. It is the detailed coastal distribution map already reused on the UnB slide **“Distribuições estimadas no Brasil do século XVI”**, beside the simpler Commons map. This is the strongest match for the author's request to use his own previous map.

Evidence for that identification:

- PNG metadata records **EXIF Artist: Kian** and **XMP dc:creator: Kian**.
- The identical image exists as `public/assets/oficina-unb/rendtrans.png`; that folder's README explicitly traces it to the `latex/mestrado` copy.
- The sibling Git history adds `mestrado/rendtrans.png` in **`dcf013c`**, authored by **Kian Sheik**, dated **2025-12-29**. The same commit updates the companion `rend.png`.
- `mestrado/body/content.tex:81` includes that companion map and captions it as an estimated distribution at European contact in the sixteenth century. The older surrounding prose is not being adopted as a current source statement.

The selected PNG is **3507 × 2480**, RGBA, **1,633,836 bytes**. Source, UnB copy and new copy all have SHA-256 **`5d7613ab27160abb65b35a2777f7e123f42248707ae381c51ed7ce4f0962be7d`**. No colors, labels, alpha, size or metadata were changed.

Suggested integration:

```html
<SharedImage image="portuguese/coastal-distribution-kian.png"
  alt="Mapa de Kian Sheik com distribuição aproximada de povos e identidades linguísticas na costa brasileira no século XVI" />
```

Use a **white or very light backing**: the ocean is transparent and parts of the labels/legend are dark. Preserve the complete legend and keep the map large. A concise caption is **“Mapa de Kian Sheik · distribuição aproximada no século XVI.”** The author can point to two or three relevant coastal names; no need to read every label.

The source graphic itself groups labels under Tupi, Guaraní and Tapuia. In speaking notes, retain the distinction that **Tapuia is a historical category, not one modern linguistic family**, and that colored areas are approximate, not fixed boundaries. The embedded bracketed source numbers were not independently resolved. The metadata/history support identifying this as Kian's map asset, not claiming that all underlying geometry/data were newly produced or independently verified here. No separate reuse license was found for this asset; reuse is within the author's requested presentation work. **Do not transfer the Epalitot/Walrasiad or CC BY-SA credit from the different Commons image.**

A second candidate, `doctoral-qualification/assets/finbow-context-20261106/present-context-map.*`, is a reproducible author-project map based on IBGE 2022 geometry. Its actual caption expressly locates **present-day municipalities associated with three projects**, not historical Tupi distribution. It is therefore unsuitable as the replacement for the historical coastal map.

## Pindaíba: correct the proposed small footline

The author's [dictionary lookup](https://kiansheik.io/nhe-enga/?query=pinda%27yba) distinguishes three homonyms:

| Dictionary row | Form | Definition / source |
| --- | --- | --- |
| **8672** | `pinda'yba¹` | “pé de anzol”; the plant pindaíba/pindaúva, also `pena'yba` (Piso, *De Med. Bras.*, IV, 185). |
| **8673** | `pinda'yba²` | Sea urchin, so called from Espírito Santo southward (VLB, II, 60). |
| **8674** | `pinda'yba³` | **“haste de anzol” — vara de pescar** (VLB, I, 65). |
| **8675** | Following note | Relates this third meaning to Portuguese **PINDAÍBA**, lack of money, and **ESTAR NA PINDAÍBA**, explaining it through fishing to eat. |

The requested **`pindá + aíba` = “anzol ruim” is not the dictionary's analysis of the financial expression**. The relevant pieces are `pindá` “anzol” (row **8663**) and `'yba` “haste” (row **11019**, second sense of `'yba²`), reflected in the headword `pinda'yba³`. `aíba` “maldade/ruindade”, adjective `aíb` “mau/ruim” (row **2511**), is a different entry. Do not silently reuse the Paraíba “ruim” element here.

Recommended compact footline: **`pinda'yba: “vara de pescar” → estar na pindaíba`**. If the author wants to explain the pieces aloud: **“pindá, anzol; 'yba, haste.”** Attribute the financial explanation to Navarro's dictionary note rather than inventing a new story about a bad hook. The dictionary's separate place-name **Pindaíba (MG)** (row **13239**) cross-refers through **Pindaúva** (13243) to the sea-urchin sense; do not mix that with the financial expression.

These are zero-based row IDs in `../nhe-enga/docs/dict-conjugated.json.gz`, not printed page numbers. Dictionary records were read directly; the cited VLB/Piso pages for these new homonyms were **not** independently collated in this subtask.

## Check record

Used targeted filename/text searches in the presentations and LaTeX repositories; read the UnB image mapping, original figure context, alternative map caption/manifest and selected dictionary records; checked image metadata and sibling Git history; visually inspected the map candidates; copied only the selected map and verified byte identity. No sibling files, existing assets, deck, CSS, shared docs or generated files were changed. The only new files are this note and `coastal-distribution-kian.png`. Root owns slide integration and layout verification.
