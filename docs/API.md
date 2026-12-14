# API and interaction

| Element | Public value | Native event |
| --- | --- | --- |
| `halation-compare` | Registered print share, integer from 0 to 100; default 50. | `halation-change` |
| `halation-density` | Bias from -5 to +5; default 0. Nine samples are adjusted and values outside byte range are clipped. | `halation-density-change` |
| `halation-crop` | One of standard, square, scope, portrait; default standard. The visualization uses an exact centered crop on a 3:2 master. | `halation-crop-change` |

Set the public `value` property to render without emitting a user event. An accepted interactive change emits the corresponding composed and bubbling event with `detail.value`. Independent packages register just their own element, and the umbrella imports all three.

The comparison surface uses two separately rendered passes of the same original railway scene. The registered pass is clipped by the seam, not simulated with a background gradient. Pointer input discriminates horizontal intent from vertical scrolling. Escape, pointer cancellation, and lost capture discard previews; only release commits. Keyboard uses the labeled native range directly. The contact rail lifts and dampens back to rest while the seam moves and the safelight glow peaks; reduced motion snaps and suppresses the glow.
