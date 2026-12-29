# QA and handoff

Apply only relevant checks. Report failures and untested states separately.

- **New build** — confirm target/route, inspect blank vs existing scope, establish roles, styles, reusable controls, template and breakpoints. Check actual text edits and one replacement asset in safe test data. Follow [responsive QA](layout.md#breakpoint-and-regression-checklist).
- **Existing work** — record affected ID, owner, branch, dependencies and nearby untouched control case. After the edit compare local value, sibling, shared definition, style identity, binding, links, event chain and relevant breakpoints. Do not edit the whole site to find out what breaks.
- **Imported content** — run [all six audit steps](figma.md#mandatory-post-import-audit). Keep a register of source frame, target node, risk, actual repair and remaining evidence.
- **Component or code** — check exposed inputs, long/empty values, every changed variant, two independent instances, focus and touch. Check SSR-safe render, Canvas resizing, Preview, navigation and cleanup. Use [code checks](code.md#starting-files-and-acceptance-checks) when relevant.
- **Release** — use [site checks](delivery.md). Confirm readiness separately from the decision to launch. For handoff include editor/branch, editable controls and collections, shared-impact warnings, external dependencies and what still needs human or runtime verification.

## Visual comparison

Match viewport in CSS pixels, zoom, device pixel ratio, theme, locale, content, scroll, loaded fonts and media. Capture target sections and an overview. Check baselines, line breaks, gutters, contours, color/opacity, shadows, crop, clipping and reading order. Record the first divergent ancestor. Recheck the same state after repairs and both sides of any affected breakpoint. Compare static states only after motion settles. A screenshot does not test hit targets, overflow outside the crop or keyboard behavior.

### Optional local comparison

If the client cannot run Python or access local files, compare available images and layer values directly. Record which measurements are estimates. Claim a pixel difference only after running a comparison on aligned captures.

Use [compare.py](../scripts/compare.py) on permitted local evidence. It does not connect to either service. Run from the skill folder, with Python 3.9+ in UTF-8 mode. Keep copies temporary and local. No network or edits to the project.

**Layers.** Convert actual reads into two UTF-8 JSON arrays. Assign the same stable `key` after matching as described in the Figma audit. Preserve original IDs separately. Do not auto-pair repeated names. Use common parent keys. Convert local coordinates to the same section origin for both, accounting for reparenting, or omit them. Example source:

```json
[
  {"key":"hero/title","parent":"hero","position":"flow","width":"fill","height":"fit","w":620,"h":96},
  {"key":"hero/badge","parent":"hero/art","position":"absolute","width":"fit","height":"fit"}
]
```

Normalize each axis to `fill`, `fit`, `fixed` or `relative`. Position is `flow`, `absolute`, `sticky` or `fixed`. Use null/omission for unknown. Optional `x,y,w,h,gap` are numeric CSS pixels. For `left,right,top,bottom` use normalized pin values with units (e.g. `"16px"`) or `"none"` for a known unpinned side. They compare exactly. Bare numeric pins are accepted as CSS pixels only when both inputs use the same convention. Check anchor fractions and transforms separately. Optional `text,font,visible,binding,link,layout,clip` should use comparable semantic values. Use explicit known values for “none” vs unknown. Avoid private copy in reports.

```sh
python -X utf8 scripts/compare.py layers source.json target.json --tolerance 1
python -X utf8 scripts/compare.py pixels figma.png framer.png mask.png --threshold 16
```

A zero exit status means the comparison ran. Inspect the JSON findings, including high-risk and unknown fields, before accepting a result. The first command reports mismatches, missing layers and incomplete evidence. Differences suggest a review, never a bulk fix. Equal pixels can hide a change from Fill to Fixed. Inspect significant unknowns manually. Modes outside the schema (e.g. mixed fractional weights) require separate checks.

**Pixels.** The second command needs Pillow. It refuses to overwrite an existing mask or rescale unequal input sizes. It composites against white, flags a pixel in white if the largest RGB channel difference exceeds the threshold, and returns a ratio and bounding box (right/bottom exclusive). Use aligned opaque captures for transparent artwork. A threshold of 16 is a starting point for noisy JPEGs. Use 0 for exact channel comparison. Review coherent edges and displaced blocks against both originals. Ignore antialiasing only after checking font and geometry. No ratio proves fidelity. Without Pillow or aligned files, inspect images directly and state the limit.
