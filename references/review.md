# Review and iteration

Save a baseline. Match location, camera, zoom, time and lighting in each comparison. Keep a short record of the visible problem, the change and the result of retesting. Prioritize misleading directions, unrecognizable landmarks and impossible overlaps.

| Area | Test | Typical correction |
| --- | --- | --- |
| Geography | Retrace a route against an official map. Check both axes for landmark pairs, riverbanks and station order. Separate near ties from true reversals. | Adjust ground layout or weights. Keep geographic fixes independent of framing. |
| Recognition | Hide labels. Inspect silhouettes from afar, facades and entrances at midrange and ambiguous details up close. Compare both versions with photos from the same side. | Distinguish geometry, shading and camera issues with the [landmark examples](landmarks.md). Check the top, main detail and base against phone controls. |
| Seams and levels | Step through both directions across bridges, slopes, stairs, platforms, tunnels and waterfronts. Inspect corners, lifted feet, shadows, reflections and eaves. | Share centerlines and heights, repair abutments, correct occlusion zones and clip water effects. |
| Street interaction | Watch approach, entry, exit and reset. Retrigger a closing door. Check hidden follow targets, simultaneous users and pause. | Use persistent IDs, occupancy zones, shared time and reversible states. |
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

Studio also uses `plan.checks` to capture close pairs 0.72 seconds apart at 1366 × 800 and seeks back to check reproducibility. Use unobstructed daytime samples. Compare opaque native actor pixels with the final frame to detect detail lost in composition. The minimum visible person height is 47 logical pixels, car width 105 and bus width 174, with at least 70% matching. Occlusion, special palettes or custom poses may require another observation time or an adapted probe.

- Run `review ./city --release --report ./captures-day-night/report.json` to match the current `index.html` with the capture report. Without a report, `review` checks only sources and the plan. It can flag common sampling mistakes in legacy or custom code but cannot certify native detail there.
- Door and boat checks use simulation state, position and terrain depth. Motion checks only establish that pixels changed. Watch the animation to identify who moved, whether doors opened in time and whether passengers stand on a moving deck. Compare key moments such as 2, 4 and 17 seconds and mid-voyage. Check each `signature` against photos. Inspect texture and visual hierarchy.
- In the calibration scene use `atlas.seek("exchange",2,0,2.2)` and inspect `sample`, `doors`, `passengers`, `water` and `ferry` in `atlas.inspect()`. Try door taps, water taps, follow, pause and resume. Verify what the final frame shows independently of registered door counts and source sprite dimensions.

The capture script checks door occupancy and opening over time. For ferries it samples 20 times per second at 8-unit intervals around the hull. It checks baked water and low land, a retracted gangway while underway and secure docking with an open gate during crossing. Verify clearance under bridges, water hidden by tall objects, routes beyond world bounds and custom hulls separately using their actual geometry.

Test each delivery format independently. Compare essential scripts and assets across source, hosted output and embedded files. When packaging changes image formats, decode and compare dimensions and pixels, especially height, occlusion and material channels. Visually similar renders can still encode different walking elevations.

Distinguish checks run from checks skipped. For comparisons, a local slider page can link each stop to supporting evidence. Keep raw reference photos, personal paths, unauthorized media and test caches out of the shipped app.
