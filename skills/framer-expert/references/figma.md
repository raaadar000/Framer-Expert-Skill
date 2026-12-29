# Figma → Framer

Use the supplied design as the visual target. Preserve its composition, hierarchy, typography, assets, proportions and interactions. Keep Figma read-only unless source edits are requested. For a live project change, inspect the Framer target and its dependencies before deciding how to transfer anything.

## Read the source

Check current [Figma MCP tools](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/) and their prerequisites. The tool names below are examples. Use the equivalents exposed by the client. Pass session handles or `skillNames` only if the active tool schema supports them. If a mandatory prerequisite is unavailable, skip that call and use permitted evidence.

1. Extract the Design file key (branch key for a branch) and node ID (`12-34` → `12:34`). Use `create_session` once when available and pass the same `sessionId` to eligible calls for this task. Keep the two platforms’ sessions separate. With a file-only URL, use page discovery through `get_metadata` if supported. Ask for the exact frame link if the target is unresolved. Never guess a node ID.
2. Read design context for the target frame. If `get_design_context` requires **figma-design-to-code**, load it first and supply the requested skill names. Request a screenshot with the initial call, or get it via `get_screenshot` if missing. For sparse results correlate child IDs with the image and fetch visible subframes in parallel. Use detailed responses for implementation. [Generated JSX](https://developers.figma.com/docs/figma-mcp-server/server-returning-web-code/) describes appearance. Its absolute coordinates do not prove source layout intent.
3. Inventory desktop, tablet and phone frames, widths, corresponding sections, component sets, overrides and variants. Where available, use `get_variable_defs` for tokens, `get_interaction_context` for prototype flows and `get_motion_context` for separate keyframe motion. Map each semantic role and mode to existing Framer styles before creating any. Equal light-mode hex values may diverge in dark mode. Track unavailable bindings explicitly.
4. Metadata only gives coarse structure. Where exact rules matter, inspect layout properties with a permitted read-only query. If `use_figma` requires **figma-use**, load it first. Follow the active tool’s skill naming, page and node lookup rules. Collect parent, sibling order, type, local bounds, constraints, visibility, Auto Layout direction, wrap, gap and padding. Read supported properties per node, especially [layoutPositioning](https://developers.figma.com/docs/plugins/api/properties/nodes-layoutpositioning/), [layoutSizingHorizontal](https://developers.figma.com/docs/plugins/api/properties/nodes-layoutsizinghorizontal/) and vertical sizing, min/max, [textAutoResize](https://developers.figma.com/docs/plugins/api/properties/TextNode-textautoresize/), text truncation, font runs and effects. Record missing values as unknown.
5. Follow the source tool’s asset instructions. Preserve original media, SVG proportions, cropping and slots. Use `download_assets` where directed, narrowing scope if capped. In Framer use durable project assets. Keep temporary Figma URLs and whole-screen screenshots out of the implementation. If a reader is unavailable, work from permitted exports and label inferred constraints.

## Choose the route

- **New site.** After inspection, estimate which preserves editable work with fewer repairs. Offer the [official Figma to HTML with Framer plugin](https://www.framer.com/solutions/figma-to-website/) for well-structured, asset-rich selections when it will save significant work. Pilot one representative section. Prefer direct native assembly for simple blocks, a poor fit to web flow, or a user who wants no manual step. Treat alternative device frames as responsive specifications unless their contents are genuinely distinct.
- **Existing site.** Trace page, component ownership, styles, breakpoint overrides and dependencies. Patch the narrowest applicable layer or instance. Audit existing imports in place. Skip redundant reimport.
- **New section.** Reuse the destination’s shell, spacing, typography, buttons and cards. Compare native assembly with importing only the unique artwork or body. Avoid duplicating headers, components and styles.

The inspected tool list showed no launcher for this plugin. Recheck official capabilities on each task. Figma’s script runner and HTML-to-Figma capture are different operations. Where a manual transfer makes sense, send a short request in the user’s language with verified links, for example:

> Please select [exact frame name and link] in Figma, run **Figma to HTML with Framer** to copy it, then paste into [destination page and parent] in Framer. Tell me once it’s there. I’ll audit and repair the layout, responsive behavior and interactions.

List only the needed frames, each linked. Exclude archives, alternates and unrelated canvases unless confirmed as target content. Keep working on independent component, asset, interaction and breakpoint mapping while waiting. After paste, refresh the target tree and identify what actually arrived. No UI automation without a separate user request.

## Intent mapping

These are candidates to verify per axis, not guaranteed conversions or MCP field literals.

| Figma evidence | Framer starting point | Check before accepting |
|---|---|---|
| Row/column Auto Layout, normal child | Stack, Relative in flow | Gap vs distributed space, cross-axis alignment, wrap, padding, reverse order |
| Regular tracks, two-axis alignment | Grid | Track minimums, spans and last row as item count changes |
| Free group, no Auto Layout | Infer content flow or contained composition | Coordinates alone cannot distinguish the two |
| Absolute / ignore Auto Layout | Absolute in the intended local parent | Pins, offsets, scale, clipping and stacking at both extremes |
| Fill Container | Fill in a parent allocating space | A percentage can look identical until gaps or siblings compete |
| Hug Contents | Fit Content on that axis | Preserve padding and allow wrapping or a width bound for long labels |
| Text Auto Width | Intrinsic/Fit for short labels | For flowing copy use bounded available width and growing height |
| Text Auto Height | Preserve intended width rule, Fit height | Check explicit breaks, line height, truncation and ancestor height |
| Fixed Width or Height | Fixed for invariant geometry, otherwise infer responsive intent | A desktop line length may mean Fill plus Max Width. Respect intentional cropping |
| Min/Max Width or Height | Reinstate supported bounds where they constrain layout | Ensure minimums plus gaps and padding fit the smallest target |
| Image Fill, Fit, Crop or mask | Match image fit, aspect ratio, focal point and mask | Compare visible subject and density after resize |
| Components, properties, variants | Reuse or map to native instances, variables and states | Recheck links, events and instance-level content |

## Mandatory post-import audit

Apply after every paste, including previously imported content. [Academy](https://www.framer.com/academy/lessons/framer-fundamentals-importing-from-figma-and-the-web) recommends checking fonts, images, spacing and responsiveness. Treat the two failure patterns below as risks to check on each import.

1. **Pair layers.** Anchor matching on the same section at the same width, locale and state. Match within the paired parent by purpose, type, distinctive text or asset, normalized name, relative geometry and visual similarity. For repeated cards prefer stable content identity over ordinal. Allow extra wrappers and split/merged nodes. Mark unmatched, ambiguous and hidden nodes separately. Confirm uncertain matches before editing. With paired reads use the [local comparison helper](qa.md#optional-local-comparison).
2. **Repair containers first.** Verify destination parent, flow, stack/grid direction, bounds, gap, padding, wrapping and height. Collapse wrappers only after checking positioning context, effects, clipping, semantics, bindings and interactions. A fixed outer section can conceal a correct child. Correct the responsible layer before adding offsets.
3. **Check every overlap.** For a badge, illustration, icon, floating card or background that changed Absolute → Relative, restore its local anchor, pins, coordinates, overlap order, overflow and scale when the design requires it. Confirm the parent retains both width and height without the decorative child. Check the inverse case when text or actions no longer contribute to flow.
4. **Check every significant text layer.** Flag Fill/Hug → Fixed even if the desktop image matches. Restore the appropriate axis rules from the table. Confirm actual fonts, weights, tracking, line heights and breaks. Test narrow widths and long Russian content. Avoid bulk Fill on labels and controls.
5. **Compare appearance and behavior.** Check colors, opacity, gradient stops, blur vs backdrop blur, shadows, blends, borders, radii, masks, SVGs, image fit, hidden duplicates, style links, mobile order, component editability, variants, prototype events, semantics, keyboard and touch paths. Wire missing states and destinations within scope.
6. **Read back and compare again.** At matched dimensions check rendered image scale against natural node size, align crops, freeze motion and wait for fonts. If both captures exist, compare an overlay and absolute pixel difference map. Inspect coherent shifted regions separately from glyph antialiasing. Recheck between breakpoints and on both sides of each switch. Report structural and visual coverage separately. Missing source or render evidence means the corresponding check remains open.

Example audit log, with outcomes to verify:

| Layer | Figma | Imported | Risk | Repair and retest |
|---|---|---|---|---|
| Hero title | Fill | Fixed 620 | High | Bound width, grow height, recheck wrap on phone |
| Media badge | Absolute | Relative | High | Pin to media, verify crop and unchanged card height |
| CTA | Hug | Fixed | Medium | Fit plus padding, verify longer translation and tap target |
