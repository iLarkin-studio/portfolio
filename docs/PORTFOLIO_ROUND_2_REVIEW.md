# Portfolio redesign — Round 2 review

## Hero interaction

The homepage retains the approved headline, supporting statement, actions and availability. The first Architecture evidence state and static wave are rendered with the initial HTML. The isolated native WebGL enhancement draws 27 animated strands at a maximum of 30 frames per second, capping the buffer at 1440 × 900 pixels and the device scale at 1.25. It initializes after hydration and uses the offscreen and document-visibility observers to suspend rendering. Graphics failure or context loss returns to the static wave. Cleanup cancels frames, removes listeners, disconnects observers and deletes shaders, the program and the buffer.

The focus selector cycles through Architecture, Delivery and Leadership every five seconds. The text area reserves the height of all states. Keyboard and pointer selection, focus/hover suspension, explicit pause/resume and the reduced-motion manual mode are implemented. The explicit pause uses the static wave. The three claims follow the approved plan and F6, F10, P2 and P3 in the career facts register.

## Rendered evidence and performance

Chromium headless, device scale 1, fresh light contexts, actual native WebGL via SwiftShader. Verified development listener PID 33440 at http://127.0.0.1:3211/. Captures, scripts and machine-readable results are in C:/Users/zhavo/.codex/visualizations/2026/12/22/01a29ecf-1d92-71a1-a7a8-426f1aeaaed9/. See round2-results.json, independent-round2.json, independent-recheck.json and the associated screenshots.

| Viewport | Round 1 Approach start | Round 2 Approach start | Round 2 canvas |
| --- | ---: | ---: | ---: |
| 1440 × 900 | 721 | 793 | 1440 × 728 |
| 820 × 1180 | 606 | 714 | 820 × 597 |
| 390 × 844 | 667 | 796 | 390 × 679 |
| 320 × 844 | 718 | 847 | 320 × 730 |

All viewport checks returned HTTP 200 without uncaught exceptions or horizontal overflow. The normal and reduced-motion layouts had identical hero heights. The narrow layouts retain the primary CTA and controls. The 320px hero extends slightly past the opening viewport.

Round 1 had no WebGL work. Round 2 recorded 702 draw calls in 1.2 seconds on desktop, approximately 22 rendered frames per second from 27 draws per frame in the sampled software-rendered browser. The independent measurement recorded 351 calls in 600 ms onscreen and on return, and zero when paused, offscreen, document-hidden or graphics-lost. Reduced motion produced zero draws. Round 2 first contentful paint in the final desktop sample was 248 ms normal and 260 ms reduced, measured against the development listener. The Round 1 captures did not record paint timings, so a historical paint delta is unavailable. These are local lab observations, not production Web Vitals or physical-device performance.

The browser checks demonstrated Architecture → Delivery after five seconds, keyboard selection of Leadership, hover and focus hold, explicit pause and resume, offscreen suspension and reentry, simulated visibility change, actual WEBGL_lose_context fallback, reduced-motion manual selection, and the first evidence state with JavaScript disabled.

## Independent design review

Initial score 8/10. The reviewer found that drawing was active but the transparent canvas composited to white. Corrected the canvas alpha and drawing-buffer settings and softened the wave behind the text. Actual independent Chromium recheck at 1440 and 390 showed distinct wave positions in frame sequences, with 71,639 and 26,667 nontransparent pixels respectively. The hierarchy, copy and controls remain readable.

Final score **10/10**: responsive design, visual motion fidelity, accessible interaction, fallback and lifecycle, hierarchy and SSR (two points each). No remaining material Round 2 findings. Typecheck and production build passed. Cross-browser and physical-device performance and accessibility are part of the integrated review.

The review accepts the hero implementation for integration. Website publication permissions and production release approval remain separate.
