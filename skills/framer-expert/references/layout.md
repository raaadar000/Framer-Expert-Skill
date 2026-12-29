# Architecture, layout and breakpoint repairs

Use the project’s vocabulary and measured values. The examples below are engineering choices. The linked sources describe editor behavior. For MCP, map each operation to the current session’s documented object, writable fields, units and reset semantics before editing. The names in the tables are design concepts.

## Find the owner before editing

| Need | Owner and scope |
|---|---|
| Routed page, CMS record, or exploration | Use a web page for a route, a CMS detail page for records sharing a template, and a [Design Page](https://www.framer.com/academy/lessons/welcome-to-design-pages-in-framer) for unshipped references and experiments. Preserve paths, anchors and locale relationships when renaming. |
| Repeated page shell | A [Layout Template](https://www.framer.com/help/articles/using-layout-templates/) shares everything outside its content slot. Inspect assignments, variables and template breakpoints alongside page breakpoints. Creating one from Home can auto-apply it to compatible pages. Check impact first. A single landing page may need only ordinary sections. |
| Shared visual system | Reuse Assets by identity. Prefer linked Color and Text Styles, shared Components and purpose-specific Variables. Trace instance, style and ancestor overrides before touching shared definitions. Keep page-local wrappers when they own width, spacing, semantics, clipping, anchoring or a binding. |
| Editable records or behavior | Keep editorial records in the owning collection, static copy in page layers or component properties. Confine code to the behavior requiring it. A native Grid with a custom interactive chart inside one card keeps the rest editable. |

Use names that survive content changes. Example convention for a new file, subject to project support for grouping:

- Page `Pricing` at `/pricing`, section `Plan Comparison`, wrapper `Content Width`, layers `Plan Name`, `Annual Price`.
- Component `Navigation/Menu`, variants `Closed`, `Open`, properties `Label`, `Destination`, `Show Icon`, layout variable `Link Gap`.
- Styles `Text/Muted` (color), `Heading/H2` (type), collection `Case Studies` with `Cover Image`, asset `atelier-cover-wide.webp`, file `PriceCalculator.tsx`. Treat slashes as conceptual grouping where needed.

## Choose the layout per axis

1. If neighboring items must move as content grows, use in-flow children. Choose one-axis Stack, wrapping Stack for independent lines, or Grid for shared tracks. Choose a free Frame for a composed illustration. Keep its outer box in flow.
2. Decide which object resolves each dimension. Intrinsic content → Fit Content. Remaining room → Fill. Parent proportion → Relative size. Constant by design → Fixed size. Browser-driven height → Viewport, with a plan for excess content.
3. If one native composition fails, try a nested layout or local breakpoint change. A custom geometry algorithm, such as a collision-aware interactive graph, can justify a bounded Code Component. A missing MCP field alone does not establish a native limitation.

Read [Frames and Stacks](https://www.framer.com/academy/lessons/frames-vs-stacks), [Stacks versus grids](https://www.framer.com/academy/lessons/framer-fundamentals-stacks-vs-grids), [sizing](https://www.framer.com/academy/lessons/sizing-modes), [bounds](https://www.framer.com/academy/lessons/framer-fundamentals-min-and-max-sizing) and [positioning](https://www.framer.com/academy/lessons/layer-positioning-modes-in-framer) for editor semantics.

| Mechanism | Responsive decision and failure to catch | MCP operation to look up and verify |
|---|---|---|
| Stack | A vertical article grows with paragraphs. A horizontal row shares available space. Changing direction changes which axis alignment governs. | Read parent layout, ordered children and positions. Change direction on the parent. Check child sizes on both axes again. |
| Gap, padding, alignment, distribution, wrap | Padding owns the edge inset, gap owns sibling rhythm. Alignment acts across the main direction, distribution along it. A logo + CTA can use space between. Free space can exaggerate gaps in a tall fixed box. Wrap tags where each line may end independently. | Read side values and units, available main-axis space, wrap behavior, gaps and alignment. Edit the owner or its exposed controls. Test a lone last item. |
| Grid | Align feature cards across rows. Reconsider column count and spans as the track budget shrinks. [Layout guides](https://www.framer.com/help/articles/layout-grids/) only aid alignment on canvas. | Inspect grid tracks, cell bounds, gap, spans and list settings. Update the container and incompatible spans together. Check incomplete rows. |
| Free Frame, Absolute, pins | Keep a badge attached to its image edge. Absolute children leave flow and cannot define the wrapper’s content height alone. Opposite pins constrain size. A rigid width plus two pins may conflict. | Resolve the intended parent, bounds and transform. Capture geometry before reparenting. Set documented edge constraints and offsets relative to the new parent. Verify at both extremes. |
| Relative position | In a Stack or Grid, copy pushes later items as it wraps. Decorative layers accidentally in flow create phantom gaps. | Inspect child position and sibling order after layout conversion. Restore in-flow copy and explicitly recheck overlapping art. |
| [Fixed position](https://www.framer.com/help/articles/why-can-t-i-set-an-element-to-position-fixed/) | Viewport-persistent navigation requires direct page-level placement. Reserve room for it and check anchor destinations, keyboard focus and the mobile bottom bar. | Check nesting and eligible root before writing position and pins. Avoid moving a shared instance across owners without checking its bindings. |
| Sticky | A chapter heading sticks after its inset until its parent ends. A same-height parent leaves no travel. A scroll ancestor can capture it. | Read every ancestor’s height and overflow, then check sticky inset, available scroll distance and sibling alignment. Verify in scrolling Preview. |
| Fill vs Relative size | Fill shares leftover space in a Stack or Grid. Two 50% children plus a gap can exceed the row. A 2:1 Fill split responds to remaining room. Percentage sizing suits an intentionally oversized backdrop. | Inspect fraction or percentage support and the parent’s resolved size. Include nonflexible siblings, padding and gap in the budget. |
| Fit Content vs Fixed size | Fit a short button around label, icon and padding. Constrain longer labels. Fix a 20 px icon when intentional. A Fit parent depending only on Fill children in the same dimension creates a sizing cycle. | Trace the chain to a definite or intrinsic dimension. Resolve that owner first. Read text wrapping and height after narrowing the width. |
| Min/max width and height | Cap reading measure on wide screens. Relax a card minimum wider than its phone container. Use a minimum height for prominence if content may grow. A maximum height needs an explicit strategy for excess copy. | Check conflicting ancestor and descendant limits. Clear a stale bound using documented reset semantics. Inspect overflow at the limit. |
| Viewport | A screen-height visual can use vh. Mobile browser chrome can obscure a CTA. Prefer a growing content section or a bounded scrollable menu. Test controls expanded and collapsed, landscape and keyboard open. | Check supported units. [CSS svh and dvh](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length) serve stable-small and changing viewport heights respectively. Verify support before passing either through MCP. |
| [Aspect ratio](https://www.framer.com/help/articles/using-images-with-unique-aspect-ratios-in-the-cms/) | A fluid width with locked ratio reserves media height. A shared crop can cut portrait subjects. Keep full logos visible, check focal points and alternate aspect ratios. | Inspect frame ratio lock separately from image sizing, crop and focal positioning. Test portrait, wide and missing assets. |
| [Overflow](https://www.framer.com/help/articles/overflow-clip/) | Clip crops without a scroll container. Hidden creates one and can break Sticky. Use Visible for intentional bleed and Scroll for reachable content. Cropping a whole page can hide broken text. | Trace both axes up the tree. Fix oversized children first. Clip only at the intended mask, preferably per axis where supported. Check shadows and focus rings. |
| [Layer order and z-index](https://www.framer.com/dictionary/z-index) | Check sibling stacking, ancestor clipping and stacking contexts when a menu sits behind art. Raising a child cannot escape ancestor clipping. | Read both branches up to the nearest common ancestor. Adjust the competing siblings or local stacking, then test hit targets, reading order and tab order. |

## Example landing page

Use a vertical page Stack. At each full-bleed section keep its background edge to edge, give it responsive gutters and center a Fill-width container with the project’s maximum width. Omit a wrapper if both responsibilities already live on one layer.

~~~text
Home
  Navigation  → shared instance, expose link layout if needed
  Main
    Hero
      Content Width  → row switching to column
        Copy  → Heading, Description, Actions
        Visual  → in-flow ratio frame, pinned decorative Badge
    Features  → Section Heading + Grid of Feature Card instances
    Pricing  → Plan Card instances, optional recommendation tag
    FAQ  → vertical Fit Stack of independent disclosure instances
  Footer
~~~

Example budget: a 960 px section with 32 px side padding and two 24 px gaps leaves 848 px for three equal tracks, about 283 px each. If real translated cards need 300 px, three tracks need 1,012 px total. Switch earlier, reduce gutters if the design permits, or use supported adaptive tracks. For a 320 px viewport with 16 px gutters, a single card must work within 288 px. Reconsider its 300 px minimum too.

## Breakpoint and regression checklist

- [ ] Record the actual Primary, ranges, linked layers, template, variant and [Text Style breakpoints](https://www.framer.com/help/articles/how-to-use-text-styles/). Inspect each independently. Preserve deliberate existing overrides.
- [ ] Make shared changes at their source. [Primary changes propagate](https://www.framer.com/academy/lessons/making-a-site-responsive-using-agents) where inherited. A local override can block that property. Verify each target rather than assuming a Tablet edit reaches Phone. Clear only the stale property through documented reset support or the editor’s property reset. Typing an equal value can leave an override. Check that unrelated local changes survive.
- [ ] Add a [breakpoint](https://www.framer.com/academy/lessons/framer-fundamentals-breakpoints) at a demonstrated layout failure. Use the page breakpoint controls or a documented equivalent. Keep connected layers. Adjust direction, tracks, padding, type, media crop and visibility selectively. Check hidden controls cannot take focus. Preserve logical order when changing the visual sequence.
- [ ] For responsive navigation reuse linked items. [Stack variables](https://www.framer.com/academy/lessons/stack-variables) can expose direction and spacing while Open/Closed describe behavior. Make long menus scrollable. Verify open, navigate, close, reopen, escape and focus return where applicable. Test touch without hover.
- [ ] Sweep available widths continuously. Sample 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 and 2560 CSS px as relevant, plus each real transition at b−1, b and b+1. These are QA samples. If [Preview disables a width](https://www.framer.com/help/articles/breakpoint-preview-disabled/), record that gap or use an available wider preview. Avoid changing production breakpoints to fit a test monitor.
- [ ] Stress-test 0/1/2/5 cards, a long unbroken slug, a two-line CTA, «Получить индивидуальное предложение», «Ёж, Й, № 42, ₽», text zoom, large media and absent optional fields. Use isolated fixtures for temporary content. Check the longest word at 200% separately. A smaller side inset can help a CTA wrap, yet a single long word may still require a supported line-breaking strategy. Recheck actual glyphs. Check horizontal scroll, truncation, empty bands, baseline rhythm, overlap and touch targets. Recheck adjacent sections and a sibling instance.
- [ ] Log width, content, state, observed problem, responsible layer, change and repeated observation. Distinguish structural reads, arithmetic and actual previews. For handoff identify the editable property, style owner, CMS field, custom code dependency and unresolved limits. [Ownership transfer](https://www.framer.com/help/articles/how-to-transfer-your-site-to-someone-else/) is a separate action with billing implications.
