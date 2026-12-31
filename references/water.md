# Water, bridges and ferry service

Match the water to its role. A small pond emphasizes trees and fish, a river emphasizes banks and bridges, and a harbor emphasizes broad paths of light and wakes. Include water where the site warrants it. Reuse the host's depth, materials and simulation clock.

## Get a still frame right

1. **Separate water level, shoreline and occlusion.** Draw land, islands, piers and abutments from the plan before adding decks and canopies. Water height sets the projection. A visible-water mask limits ripples. Estimate apparent depth from distance to low banks or use bathymetric data where available. Treating treetops, spires or railings as shallow banks creates bright halos.
2. **Grade shallow to deep.** Move from dark contact edges through luminous shallows to broad areas of low contrast. Use local hues, including characteristic salt ponds and wetlands. Compute distances across the world or with sufficient tile overlap. In a 2:1 view one vertical screen step approximates two horizontal steps. Break up contour bands slightly and check for heavy outlines along straight embankments.
3. **Reflect actual geometry.** With `x=a-b, y=(a+b)/2-z` and water height h, reflect a point in the same column at `y+2*(z-h)`. Use only points above water. Resolve overlapping projections by depth. Banks, piers, hulls and people occlude water. Precompute static reflections. After depth testing a moving hull, reflect each column from its actual waterline and increase fragmentation and fading with distance. The compact template provides static reflections. Connect moving hulls to the host's entity depth.
4. **Connect bridge approaches.** Inspect a section from curb to ramp, abutment, deck and opposite bank. Match both heights and grades to the paths. Share one elevation curve among deck, rails, feet and shadows. The deck covers water while arch openings reveal it. Leave rail gaps for stairs, boarding points and side paths.

## Animate light and water

- Generate two seeded wave layers at different scales in world coordinates. Advance phase with simulation time, interpolate continuously and quantize to short horizontal clusters. Hold the camera still and watch highlights form, break and fade. Panning should preserve phase at each world point. Slow and soften small ponds. Use longer waves in harbors. Vary spacing and brightness.
- Preserve local water color by day. At dusk contrast cool sky reflections with a directional warm band positioned by a scene parameter. At night sample emissive materials, jitter horizontally and break up vertical streaks. Distinguish cool glass, warm portholes and streetlights. Leave plenty of dark water between highlights.
- Mask both sample and destination pixels to prevent refraction from pulling in land, neighboring water or bridge colors. Cache continuous water spans per row and skip dry areas. Reuse low-frequency geometry and wave tables, clipping to the viewport. If materials and lighting share high bits, identify water before decoding the rest. The compact kit uses RGB. A host canvas may use ABGR. Check pure red, pure blue and translucent blends when porting.
- Hit-test controls and entities before visible water in the current frame. Convert the pointer through actual canvas display dimensions to world coordinates. Ignore drags, pinches and cancellations. Spawn a few elliptical rings that slow and fade. Freeze on pause, rate-limit repeated taps, preserve preceding rings and clear them on world changes. Feeding spots, boats and birds may share the event and position. Play its sound once.

## Simulate navigation when boats are present

- Verify the operator, boarding and arrival piers, stop order and berth orientation separately. Nearby services can use different schedules and hulls. Resample splines by arc length. Use cumulative distance for position and tangent heading. Slow before docking. Double-ended boats reach zero speed before reversing. Sample the bow, both sides and stern at the waterline for an entire circuit, more densely in turns. Check banks, floating docks and overhead clearance. Testing only the center misses scrapes.
- A typical sequence is secure the vessel → lower the gangway → open the gate → disembark → board → retract and close → depart. Match the local procedure. Clear the connecting span before departure. Bind deck, gangway and shore path to berth coordinates. Onboard passengers move in hull coordinates. Drive the follow camera, announcements, footsteps, horn, engine and lamps from one trip state.
- Sample both stern corners over a short history. Use speed at emission for foam intensity and age for spread and decay. Preserve old curves after turns. Existing waves fade at berth and stationary boats generate no new wake. Reconstruct history from simulation time to avoid artificial trails after pause or seeking. Keep visible wakes when the boat leaves the viewport.

## Runnable calibration scenes

`new ./harbor --waterfront` starts with the [Studio ferry and two piers](studio.md). `Pixel.wave` marks water, `depth.js` generates shore distances and projections, and `water.js` draws moving highlights.

For the legacy bridge study run `python3 "$SKILL/scripts/atlas.py" new ./quay --compact --waterfront` and open the generated `index.html`. The fictional bridge and promenade demonstrate projection, framing, materials and touch controls. To keep an existing scene's colors and locations, consult the [water module](../assets/block/atlas-water.js) and [bridge section and pedestrians](../assets/waterfront/scene.js) independently.

In the compact template's `paintCity`, draw water with `Pixel.flat(-180,-600,360,1200,1,Water.color('lake',0x218495))` before the banks and bridge. Available materials are `lake`, `harbor` and `marsh`. Choose the base color in the scene. In `plan.json`, `"water":{"sunX":-104}` sets the projected horizontal world coordinate. Skip wave generation and frame effects with no visible water. This compact study omits real-world evidence, ferries, animals and sound.

## Repeat checks from the same camera

- In the bridge study, freeze people and water with `atlas.seek('span',3.25,0)`. Switch to dusk and night. Inspect bridge feet, rails and reflected lights while paused. Resume and check foot contact. Select `quay` to inspect the gap to the steps.
- Pan at fixed time, align overlapping world regions and compare water pixels. Advance time and check that waves change without touching static land. Tap bridge, open water and shore separately. Drag, pinch and pause. Check that new ripples stay in water.
- For large maps check tile seams, viewport entry and exit, the same tile in three light settings, stale requests after city switches, boat tracking, docking and the next departure. Compare open and sheltered water in the final build where present.
