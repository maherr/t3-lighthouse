# Theme architecture review

**Last updated:** 2026-12-21

Opened 15 candidates. Paid 10 and carried 5. The starting tree was clean at
`8cf50d8`. All six files appeared in the only commit. The theme JSON held all
250 lines of CSS. The README and WebP defined the installation and motion
contract. The preview, license and ignore rules needed no changes.

## Paid

| Commit | Change |
| --- | --- |
| `6cee866` | Render the shipped JSON and WebP in both motion modes before changing the CSS. |
| `9513cf2` | Document how to edit and diff CSS without maintaining a second copy. |
| `a7ed87d` | Define each gradient mask once and share the header fade height with the timeline. |
| `3b85892` | Share frosted glass values while preserving the two surfaces' cascade priorities. |
| `7d3ae32` | Define the action accent and foreground once. Remove the misleading white icon comment. |
| `1e752e5` | Nest dependent control rules and share the model and project picker highlight. |
| `e4508a9` | Derive the page, header and four fade stops from one canvas color. |
| `94c1d88` | Move the encoded glass artwork below the editable filter settings. |
| `f1a98e1` | Detect missing glass effects and check the canvas in the rendered fixture. |
| `7b67a3b` | Exercise the class-dependent controls below, including the permissions fallback. |

## Carried

All items in this section were closed without work on 2026-12-21 by owner decision. The entries stay as evidence.

T3 owns the markup. Removing representative classes in a synthetic fixture
changed the results below. Broader selectors could style unrelated elements.
Verify a stable replacement in T3 before retiring each rule. See [todo.md](../todo.md).

| ID | Theme dependency | Why it stays |
| --- | --- | --- |
| C1 | Timeline `.messages-timeline-scroll` | Identifies both the scroller receiving the 34px fade and the parent that must stay transparent. |
| C2 | Model initials `span.absolute` | Distinguishes the dark initials tile from other hidden icon content. Dropping the class lost the tile in the fixture. |
| C3 | Permissions `.lucide-shield-off` | The context control without an explicit permissions attribute lost its amber highlight. Matching all context controls would be too broad. |
| C4 | Assistant actions `.tabular-nums` | Distinguishes footer actions from other buttons in an assistant row. The fixture lost the action highlight. |
| C5 | Command labels `.text-foreground`, `.text-muted-foreground` (including opacity variants) and `.text-secondary-label` | Primary and secondary labels need different contrast on amber. Removing the primary and muted classes lost those colors. |

## Verification and scope

Run `node tests/theme.mjs` as described in the [README](../README.md#editing-the-theme).
The fixture checks computed styles in Chromium. It does not load the T3 app.
The control rules use native CSS nesting.

The review also compared 25 properties on 1,670 synthetic elements and
pseudo-elements in each motion mode against the starting commit. No differences
were observed. The reduced-motion render matched pixel for pixel. On disposable
copies, the tests detected a reversed motion choice, a missing glass filter
and six class renames.

The 52 color roles, three embedded images and both shipped image files
remain unchanged. Equal color values serve distinct T3 roles. The two glass
maps have different dimensions and displacement scales. Keeping those
distinct preserves independent behavior without a generator or extra install file.
