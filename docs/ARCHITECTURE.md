# Halation Bench architecture

Each plate is a dependency-free browser module. The main gallery imports the same modules as the standalone demos. Visual halation, masks and density swatches are original local layers, not results fetched or computed from a connected camera.

~~~mermaid
flowchart LR
   P[Pointer preview or native input] --> State[Validate control range]
   State -->|Commit| Result[Update public output and emit user event]
   State -->|Cancel| Last[Restore last committed proof]
   Result --> View[Render masked proof or printed sample]
   Result --> Motion[Finish the contact plate effect]
   Reduced[Reduced motion preference] --> View
~~~

The modules do not assume that registration, density and crop values share state. Integrators may synchronize them in application code through public events without embedding gallery markup inside the application.
