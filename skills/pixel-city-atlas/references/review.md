# Review and iteration

## Smallest useful evidence

Run `python3 "$SKILL/scripts/atlas.py" proof ./city --out ./sample-01 --focus STOP_ID` on the hardest changed stop during edits. A focus run captures two lights and layouts plus matching details. Keep one project, stable seed, camera, subjects and time. Read the short output and board.png. Open the failing full frame or strip next. Do not dump generated HTML, raw reports, full atlases or repeated captures into context. Omit --focus and choose a fresh directory for the final pass.

For each applicable row below, compare the actual scene with an independent reference and record the most important observation. Verify the named feature exists without the label, the same actor completes the action, and one unadvertised side street holds up. Treat any missing primary feature, disconnected path, floating support, frozen moving subject or loss of native detail as unfinished. Fix the cause and retest. A matching asset score proves visibility only. A small depth witness can catch a missing tower, but cannot validate the shape. A successful script still requires visual review.

For generator or probe changes, run `node "$SKILL/scripts/smoke.cjs"` first (Node, Playwright, Chromium, Python 3). It builds the supplied cinema offline in temporary storage and exercises the subject probes on one control and four broken variants. It makes no model calls. Use `node "$SKILL/scripts/check-cars.cjs" "$SKILL/assets/studio"` for a quick vehicle sweep. These diagnostics do not replace the project's own browser proof. Verify a fresh one-corner task only for new design guidance or a changed engine. Compare the first unassisted delivery at equal scale with a held-out mature reference. Keep original failures in the record.

Save a baseline. Match location, camera, zoom, time and lighting in each comparison. Keep a short record of the visible problem, the change and the result of retesting. Prioritize misleading directions, unrecognizable landmarks and impossible overlaps.

| Area | Test | Typical correction |
| --- | --- | --- |
| Geography | Retrace a route against an official map. Check both axes for landmark pairs, riverbanks and station order. Separate near ties from true reversals. | Adjust ground layout or weights. Keep geographic fixes independent of framing. |
| Recognition | Hide labels. Inspect silhouettes from afar, facades and entrances at midrange and ambiguous details up close. Compare both versions with photos from the same side. | Distinguish geometry, shading and camera issues with the [landmark examples](landmarks.md). Check the top, main detail and base against phone controls. |
| Seams and levels | Step through both directions across bridges, slopes, stairs, platforms, tunnels and waterfronts. Inspect corners, lifted feet, shadows, reflections and eaves. | Share centerlines and heights, repair abutments, correct occlusion zones and clip water effects. |
| Street interaction | Watch approach, entry, exit and reset. Retrigger a closing door. Check hidden follow targets, simultaneous users and pause. | Use persistent IDs, occupancy zones, shared time and reversible states. |
| Human motion | Compare the same figure in eight directions. Scrub through step, turn, crouch, seat contact and rise. Watch the hands and carried objects during each transfer. | Match the planted foot, grip, hip and cushion. Fix the joint or pivot that slips before adding more frames. See [people and facilities](life.md). |
| Cycling | Observe a full crank turn, brake, wait, glance and push-off. Check both wheels behind a passing bus and in open view. | Keep pedal phase continuous across street segments, lower a supporting foot at rest and keep color and elevation maps aligned. |
| Desktop and touch | Test the actual entry, portrait and landscape, narrow screens, long names, taps, pinch, wheel, keyboard, pause, home and repeated changes. | Adjust framing, touch areas and safe margins. Keep hints clear of important actions. |
| Crowds | Watch crossing, clearance and vehicle release from one camera. Follow a complete trip. Sample either side of door opening, handoffs, turns and resets. | Check clearance, door opening, gesture direction and identity at transitions. See [Shibuya](shibuya.md). |
| City music | Cold-start a deep link, select another track, change cities and return. Delay an old request. Check the first signal, loop and mute. | Compare decoded audio, actual output and selection with the [music tests](music.md). Test hosted and offline versions separately. |
| Animation and sound | Compare dusk and night at the same time. Check music, ambient audio, mute, background, resume and rapid changes. | Light by material, fade smoothly, deduplicate events and cap concurrent voices. |
| Waterfront and transit | Align world coordinates across paused, panned and later frames. Sample a full hull circuit and boarding order. Tap water and bridge separately, then drag. | Clip water, reflect true heights and hold occupied passages open. See [Water and ferry service](water.md). |
| Multiple cities | Switch during an interaction and quickly return. Try deep links with place and lighting, back, narrow screens, slow loads and offline builds. | Discard stale responses, isolate city state and update script and asset allowlists. See [Adding cities](cities.md). |
| Output | Check delivered entry points for load errors, missing tiles, external requests, pan stutter and cache growth. Disconnect for offline tests. Travel around large map edges. | Rebuild derived files, remove stale names and icons and restore missing dependencies. |

For template pages you develop, drive `atlas.seek(id,t,mood)` in a browser test and generate thumbnails by stop. Start with the overview, then enlarge entrances and occlusions. When rendering reuses a pixel buffer, copy or encode each sample before drawing another frame. If every panel shows the last frame, check for shared buffer references. Use pixel differences, path continuity and position assertions for screening, followed by visual inspection.

## Batch captures and motion checks

For a trusted local template project, build first. With Node.js, Playwright and Chromium available, use a new output directory. Set `CHROME` to an existing Chrome executable if needed.

```sh
node "$SKILL/scripts/capture.cjs" ./city ./captures-day-night 1.86
```

The script captures day, dusk and night at every stop in 1280 × 800 and 390 × 844 viewports and writes `report.json`. The last value fixes simulation time in seconds. It reports page exceptions, external requests, mismatched source and baked plans, out-of-bounds controls and nearly monochrome canvases. Update tests when changing interactions or selectors.

Studio also uses `plan.checks` to capture close pairs 0.72 seconds apart at 1366 × 800 and seeks back to check reproducibility. Use unobstructed daytime samples. Compare opaque native actor pixels with the final frame to detect detail lost in composition. The minimum visible person height is 47 logical pixels, axial car width 105 and bus width 174, with at least 70% matching. Occlusion, special palettes or custom poses may require another observation time or an adapted probe.

- A roadCar uses a direction-dependent projected width. Check vehicle depth, tire contact and multiple materials. Track the same ID through short intervals at different signal phases. Examine actual turn, curb and lighting continuity with the [vehicle checks](vehicles.md).
- Run `review ./city --release --report ./captures-day-night/report.json` to match the current `index.html` with the capture report. Without a report, `review` checks only sources and the plan. It can flag common sampling mistakes in legacy or custom code but cannot certify native detail there.
- Door and boat checks use simulation state, position and terrain depth. The general motion flag only establishes that pixels changed. Vehicle tracks independently compare a stable ID across frames. Watch the animation to identify who moved, whether doors opened in time and whether passengers stand on a moving deck. Compare key moments such as 2, 4 and 17 seconds and mid-voyage. Check each `signature` against photos. Inspect texture and visual hierarchy.
- In the calibration scene use `atlas.seek("exchange",2,0,2.2)` and inspect `sample`, `doors`, `passengers`, `water` and `ferry` in `atlas.inspect()`. Try door taps, water taps, follow, pause and resume. Verify what the final frame shows independently of registered door counts and source sprite dimensions.

### Inspect the entry and the streets between stops

Open `entry-1280.png` and `entry-390.png` first. Studio captures a fresh load at each size before the test camera takes over, with reduced motion requested to hold the image when supported. The ordinary stop captures can have a different zoom. Also open normally with motion enabled, play through the first event and repeat the actual touch path. Test the following observations.

- Can a viewer tell where people can go, what is happening and how to get closer? Frame the activity with a foreground edge, a clear interaction and an inhabited return. Keep a whole body, its contact surface and the route into the scene readable beneath the controls. Compare the same action to a quality reference at similar **displayed** person height.
- Inspect `streets-01.png` and subsequent sheets. Each row follows plan order. The middle thumbnail uses the stop's aim at 1.75×. The sides sample street level about three quarters of a view left and right of the anchor. The report gives the actual projected centers after clamping. Repeated views at a map limit are possible. These samples diagnose visual continuity. Trace actual routes and connections separately.
- Find the weakest panel. Look for cloned roof equipment, identical wear or lighting repeated across unrelated properties, a sudden change in detail behind the hero corner, exposed ground or a roof cutting off the only action. Preserve uniform construction when the source shows it. Break accidental repetition at its source in the footprint sequence, use, age or occupation, then compare the same view again.
- If your engine lacks the Studio camera hooks, pan and capture these views manually. Keep a matched pair of the weakest street before and after repair. Test one ordinary walk at real speed with the UI visible. For follow mode, measure the longest continuous loss of the subject's head and torso along the route. Inspect that interval and any loss during a key gesture. Separate intentional interiors from accidental roof occlusion. Adjust the path, sight line or camera framing, then replay the same interval. A marker can help with orientation while a subject is intentionally indoors.

### Check an action at its contact point

For a Studio project add `actionChecks` to the top level of `plan.json` for the everyday action the user should notice. Pick the **actual** times at approach, contact and consequence. This fictional example describes a parcel exchange.

```json
"actionChecks": [
  {"place":"post","at":[980,1114,33],"radius":56,"times":[2.4,2.85,3.2,4.1],"watch":"The clerk lets go as the customer grips the parcel and turns away."}
]
```

- `at` is the world point [a,b,z] where contact occurs. Set `radius` to 12–160 logical pixels around the point (default 64), `zoom` to 0.76–4.4 (default 1.6) and `times` to 3–5 increasing seconds. Select a stop that keeps the entire crop in view. Normal checks and the release procedure still apply.
- Rebuild and capture. Inspect `action-01.png` and subsequent strips in time order. Each panel magnifies the same composited region at 2×. A fully unchanged pair or a change after rewinding to the first frame fails review. If a deliberate hold looks the same, sample its beginning and the next meaningful pose.
- **Judge contact by eye.** Passing traffic, a blink or a moving shadow inside the crop can register change while the main action is broken. Follow each hand, the object and the receiver. Compare both sides of the transfer. Fix the pose or the path if an object floats, duplicates or disappears. For tap-only events capture the same phases after a real tap in the browser, since seeking clears temporary input.

### Check the cast before street occlusion

In populated projects using the current Studio renderer, `capture.cjs` also writes `people.png`. The top shows everyone standing. The four strips below show each selected character turning, blinking and waving. `simulation.people.samples` lists their IDs, starting with a custom `portrait:true` character when available. Compare the [reference sheet](people.png) and [face corrections](life.md#faces-and-expressions), then find those people in the street at normal zoom.

- The default 40 characters yield 6,880 pose checks and 4,800 visible wrist checks. Compare idle and blink pixels across eight headings. Expect `2, 2, 1, 0, 0, 0, 1, 2` separate eye regions with matching top and bottom rows for pairs. A stray changing pixel can indicate a moving fringe, lens or cheek.
- Inspect `simulation.people.problems` for clipped poses, misplaced feet, detached wave pixels and empty wrist anchors. These checks cannot judge an expression or tell whether a bag is on the correct side of an opaque coat. Inspect the moving composite as well. Adapt the tests for intentional masks, different sheet layouts or airborne actions.
- When porting a renderer, compare decoded pixels for matching IDs, costumes, headings and action phases. Map actions by meaning before comparing row numbers. Rebuild each city's local outfits and check both the generated sheet and the running page.

### Read the movement checks

- For `rider` and `seated`, the current Studio probes both images in a pair. At least 70% of a native pose must match, with a visible height of 52 or 37 pixels respectively. Look for a bus hiding the second frame or controls covering shoes. These are example-scale thresholds. Adjust them for the actual subject and projection.
- The script checks door occupancy and opening over time. For ferries it samples 20 times per second at intervals up to 8 units around the hull. It checks baked water and low land, a retracted gangway while underway and secure docking with an open gate during crossing. Verify clearance under bridges, water hidden by tall objects, routes beyond world bounds and custom hulls separately.
- For a seated service inspect `simulation.harbor.trips` in the report. Each leg lists unique boarding, seated and next-stop exit IDs. The `crossings` counter counts occupied time samples. A boarding can occupy several samples. Check `duplicate`, `crowded`, `missedSeat` and `lost` if the sets disagree. Follow a specific passenger through a cabin by tapping them. The camera must keep the same target while the body is occluded.
- The wake probe isolates the fastest part of the route. It pans a synthetic water mask by 13 pixels, checks dry strips and waits one wake lifetime after arrival when the layover permits. Expect some foam pixels at speed and zero `land`, `drift` and `atRest` errors. Also watch the real turn, pan the hull just outside each screen edge, seek backward, and tap both ends of the boat and the water beside it.

Test each delivery format independently. Compare essential scripts and assets across source, hosted output and embedded files. When packaging changes image formats, decode and compare dimensions and pixels, especially height, occlusion and material channels. Visually similar renders can still encode different walking elevations.

Distinguish checks run from checks skipped. For comparisons, a local slider page can link each stop to supporting evidence. Keep raw reference photos, personal paths, unauthorized media and test caches out of the shipped app.
