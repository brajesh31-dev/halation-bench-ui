# Halation Bench architecture

Halation Bench is a collection of independent browser modules, an umbrella import, and a static gallery. Each custom element owns its rendering and its internal state. The gallery imports the same modules as the standalone pages. No server is involved in calculating the seam, the density samples, or the crop mask.

~~~mermaid
flowchart LR
   Native["Keyboard / native input"] --> Accepted["Validate, compare, commit"]
   Drag["Artwork pointer input"] --> Draft["Captured preview"]
   Draft -->|Release| Accepted
   Draft -->|Cancellation| Restore["Restore accepted value"]
   Accepted --> Surface["Reflect value, update SVG and text"]
   Accepted --> Event["Emit one bubbling user event"]
   Event --> Host["Optional application summary"]
   Restore --> Surface
   Motion["Reduced motion preference"] --> Surface
~~~

## Packages and delivery

The three standalone modules define one tag each. The top-level import loads all three; subpath exports are appropriate when a UI needs only one plate. A standalone control cannot depend on the gallery or host fixture to register. Pages serves a checked allowlist, including the original workbench, per-control demos, documentation and a two-control proof ticket. It does not package that whole deployment as a runtime module.

## Integration boundary

The [proof ticket](../examples/proof-ticket/index.html) listens on its two controls, then derives its text from their accepted values. During a preview, the old ticket remains stable. Reset assigns public properties silently and refreshes once. A real host could store the accepted state itself, but neither the sample page nor the control owns account-specific data. This distinction preserves the native inputs and the contained animation if the library is integrated into another site.

See the [API](API.md) for public events, [design system](DESIGN_SYSTEM.md) for each original layer, and [verification](VERIFICATION.md) for the evidence required before an update is shipped.
