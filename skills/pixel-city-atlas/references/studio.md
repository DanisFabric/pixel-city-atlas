# Building a standalone city from an empty directory

Use this workflow for a new browser project. The kit contains an editable renderer, people, vehicles, street furniture, animated doors, ferry routes, reflections, lighting and touch controls. Set `SKILL` to the absolute directory containing `SKILL.md` and work in the target workspace. No previous city project is required.

Choose and use the relevant [NB3 tools](nb3.md). By default, `new` checks for NB3 and installs missing skills. Use `new ./city --offline` for offline work or when installation is disallowed. Built-in art remains available. Store additional outfits, eight-direction sprites, props and animal loops in the project with `nb3_import.py`.

```sh
python3 "$SKILL/scripts/atlas.py" new ./city
# For an existing empty directory, use new . instead.
python3 "$SKILL/scripts/atlas.py" check ./city
python3 "$SKILL/scripts/atlas.py" build ./city
python3 "$SKILL/scripts/atlas.py" review ./city
```

For calibration or an unfamiliar rendering issue, open the calibration scene. In the browser console, try `atlas.seek('exchange',2,0,2.2)` for people and wheels, `atlas.seek('landing',4,0,1.8)` for passengers and `atlas.seek('dock',38,2,1.3)` for night lighting. Compare the results with the two renders below. **Use these scenes to calibrate detail.** Replace the fictional harbor, tower, American streets and store names when building a real city.

![Native street detail showing shop windows, traffic lights, walking poses and ground shadows](street-standard.png)
![Pier, gangway, vessel gate, passengers and reflections sharing a landing point](pier-standard.png)

## Complete a local street corner first

1. [Verify the geography](place.md). Choose a photograph showing the main landmark, entrance traffic, curb and vehicles together. Record the anchor, a feature visible on screen and a tricky overlap. Keep `"engine":"studio"` in `plan.json`. Replace the title, language, places, coordinates, checks and routes. Remove `study` and unrelated content. Give each place a one-sentence `signature` describing a shape or action visible with labels hidden. Anchor an entrance at street level and use `aim:[dx,dy]` to frame a tower crown. See [geography tools](kit.md) for axes, routes and connections.
2. **Keep sprites at native resolution.** Usually edit the two callbacks in `scene.js` and the plan. Retain the world, engine, controls and native actors. At default zoom a 1366 × 800 viewport covers about 2120 × 1242 logical pixels. A 64 × 64 person cell includes transparency. Standing height is usually 55–60 with feet at `[32,58]`. A car projects to about 130 pixels and a bus to 230. Allow about 90 for a shop floor, 70 for upper floors and 60 for a door. Keep these units consistent. For more districts, use navigation, camera offsets or regional loading. Adjust street widths, spacing, framing, geographic compression and display scale before reducing sprite detail.
3. Fill terrain, roads and sidewalks in `paintCity(sites)`. Derive each landmark from `sites.get(id).at` in a dedicated function, working from masses to bays, roof and entrance. Leave room for customers and give back streets and roofs depth. Check daytime silhouettes, dusk materials, local night lights and one full action up close. Vary geometry as well as labels. Base alleys, tree species, signs, transport, clothing and business activity on local evidence. Adapt interface text and navigation in `shell.html` and `controls.js`.
4. Add locally motivated events in `animateCity(t,sites,actors)`. Drive people, facilities, traffic, lights, optional audio and camera from one clock. Extend existing path and rendering functions for local transit.
5. Compare corners at similar **on-screen person heights**. Inspect cuffs, wheel arches, tree crowns, storefront glass, steps, eaves, contact shadows and background occlusion. Expand once the landmark reads at a distance and activity holds up close. Remove demo branches, placeholder colors and unrelated boats.

### Diagnosing lost detail

![Six poses at matched display height, downsampled above and native below](scale-comparison.png)

A project depicting the Bund used the same source poses as the atlas, but resampled each 64 × 64 cell to 21 × 23 during composition. The six figures dropped from 58–59 visible pixels to 22. Cars retained about 39% of their linear resolution and foreground canopy width used a factor of 0.24. Zoom could no longer recover shoes, wheel arches, camera straps or bag clasps. Trace the source cell, crop, pixel sampling, occlusion and display before redrawing artwork. Distant figures and saplings may be smaller. Preserve detail on the main street.

## Studio API

### World and drawing

`bounds:[left,top,width,height]` uses projected logical pixels. Width and height are multiples of 512, with up to 16 million pixels in total. The build renders the full region before splitting it into 512-pixel tiles. Start with `[-2560,0,5120,3072]` or less. Allow room for roofs and draw to the edges of the reachable area.

Projection is `[a-b,(a+b)/2-z]`. Use `Pixel.flat`, `wall`, `face`, `box`, `line`, `cyl`, `disk` and `sprite`. Combine RGB integers with `Pixel.bulb`, `neon`, `cold` or `wave` using bitwise OR. The engine handles projection, shadows, reflections, depth and materials. Set `Pixel.seed` per block. Inspect `Object.keys(Props)` for names without reading the encoded `art.js`. Retain `NB3-LICENSES.txt`.

For built-up neighborhoods, follow [Local building standards](frontage.md). Write project-specific drawing functions from the observed footprint, section, bay spacing, roof and street use. Test a return wall, ordinary connecting street and occupied threshold. Use the sample buildings to check scale and depth.

### Streets and vehicles

- `District.block(i,j,(a,b)=>{…})` supplies roads, paving, lamps, crossings and street trees. A block spans 736 units from `[736*i,736*j]`. Keep main structures roughly within relative coordinates 140–574 and walking lanes near 116 and 602. Grid traffic uses nonnegative cells. Negative cells can provide scenery. The fictional `District.row` demonstrates placement. Draw the local supporting buildings in the destination project. Design a distinct mass, facade and entrance activity for each landmark.
- On irregular shorelines, draw polygons, steps and parcels directly. Use `Street.walk(a,b,u,v,count,z,lane)` for straight paths, `Street.bench(a,b,side,occupied,z)` for seating, `Street.tree(a,b,type)` for trees and `Street.glow(a,b,z,radius,kind)` for local light.
- For oblique roads or turns use [roadCar](vehicles.md). For straight axial custom lanes, call `actors.vehicle(a,b,z,id,axis,reverse,braking,type)` with axis 0 along a or 1 along b and type `car`, `taxi` or `bus`. Supply positions, braking and direction according to signals. For grid traffic use `Street.edge(i,j,axis)` and `Street.data.leftTraffic`. Set `plan.busLabel` and `busLine` for signs. Edit models in `vehicles.js`.
- The grid also uses `Riders.get(kind,rev,index)` in `vehicles.js`. It generates a 64 × 88 color and height pair on demand for four commuters, two headings and 27 crank, stop and push-off poses. See [rider motion](life.md). Check Clock Market at 10 and 10.72 seconds with zoom 2.1.

### Facades and doors

Use `Buildings.building(a,b,w,d,n,wallColor,trim,name,style,sideName)` or `office` for secondary structures. For custom buildings, combine `Buildings.facade(side,a,b)` methods `panel`, `slab` and `point` with `glass`, `windows`, `awning` and `frontGable`. Side 0 runs along +a and side 1 along −b.

`Buildings.shopfront(side,a,b,width,trim,name)` registers a door. For an off-grid entrance, set `Street.data.doors.at(-1).landing=[reach,dir,run]` to the clear distance toward the street, turn sign (±1) and distance along the street. Try `[32,1,130]`. The threshold assumes z=4. At other heights update both `doors.js` and the door panels. Heavily occluded doors can be filtered out. Inspect `CITY.doors` and `atlas.inspect().doors`. Set arrival time with `d.cue`.

### People and timing

Studio creates 40 characters in `people.js`. The default and `--waterfront` projects share the same renderer. To reproduce the first two [portrait examples](life.md#faces-and-expressions), add these overrides inside `paintCity` after setting up the wardrobe. This keeps other IDs intact. For an existing city, preserve its own wardrobe and action rows when porting the renderer.

```js
Object.assign(Street.data.wardrobe ??= {}, {
  5: {hair:'bob', dye:2, role:'skirt', coat:0xffb72b, leg:0xb44361,
      trim:0xff8475, portrait:true},
  7: {hair:'crop', role:'glasses', coat:0xc6aa81, coatLength:8,
      leg:0x273149, trim:0x724834, shoe:0x603e35}
})
```

Rebuild after editing the wardrobe so the pose cache starts clean. In the starter's `animateCity`, replace the wave flag and the call for ID 5 with the two lines below. View Fountain Square to compare the raised hand and the front view with glasses. Change row 8 to 9 for a blink. In a custom scene use your own clear standing positions.

```js
person(a+143,b-96,4,5,14,2,false,false)
person(a+183,b-96,4,7,8,0,false,false)
```

In `actors.person(a,b,z,id,row,frame,flip,idle)`, IDs range from 0 to 39. Rows 0–7 cover eight directions with 12 frames each. Rows 8 and 9 are idle and blink, 10 seated and 11 actions. Action frame 1 takes a photo, 3 checks a phone and 10 → 11 raises a drink.

The native renderer caches single cells. Keep each row and frame distinct in `poseSprite` if extending the sheet. Use `idle=false` when selecting exact poses. For an eight-way heading `d` from 0 through 7, the following cells let a rider sit and look around without rotating the chair.

| Motion | Row | Frame |
| --- | --- | --- |
| Lower into a seat | 10 | `7 + min(d,8-d)`, mirror for d > 4 |
| Seated | `8 + (d >> 2)` | `8 + (d & 3)` |
| Look to either side | 12 or 13 | d |
| Blink while seated | `12 + (d >> 2)` | `8 + (d & 3)` |
| Raise, wave and lower a hand | 14 | 0, 1, 2, 3, 2, 3, 2, 1, 0 |

For walking, waiting, crossing and steps, try `actors.routeWalker('unique',5,[[0,900,900,4],[4,1040,900,4],[6,1040,900,4],[10,900,900,4]],t,1)`. Each node holds `[seconds,a,b,z]`. Repeated positions create a stop for an action. Close the route at the last node. Match local signals, pace and occlusion. Check foot contact and lane clearance.

### Waterfront and camera

- Draw the sea with `Pixel.flat(a,b,w,d,0,Pixel.wave|0x298bad)`. A pond may sit at z=3. Shape faces to the actual shore. `Street.data.sunX` sets the projected horizontal position of sunset reflections. `District.pier(a,b,length)` and `Street.data.cruise={stops:[[a,b,length],…]}` illustrate two parallel berths extending along +b. For other orientations, boats or stop counts, revise approach and departure tangents, gates and passenger routes in `cruise.js`. Test a full circuit. Remove piers and cruise settings for inland scenes. See [Water and ferry service](water.md).
- `atlas.seek(id,time,mood,zoom=1)` pauses and redraws synchronously. Use moods 0, 1 and 2 for day, dusk and night. Wait for image decoding before using `window.atlas`. Read the viewport with `atlas.state()` and sample the composite with `atlas.inspect()`. See `controls.js` for gestures, keyboard, following, doors and water taps. The starter is silent. See [City soundtracks](music.md) when audio is requested.
- For a moving reference point, try `atlas.seek('landing',25,0,3.2,'ferry')` for the observation deck and `atlas.seek('dock',59,0,2.84,'ferry')` for the return turn. These times belong to the 72-second example. Tap a waiting passenger around second 8 to follow their trip. Tap an empty part of the hull to follow the boat. Use Exit to release the camera.

## A custom cinema block

The [cinema and record shop scene](cinema-example.js) and [matching plan](cinema-plan.json) show how setbacks, vertical windows, a crescent, a projecting marquee and a wall mural give a fictional street its identity. Run `new` in another empty directory. Copy these files to `scene.js` and `plan.json` respectively, then run `build`.

![Luna Cinema and the record shop at dusk, rendered with the same engine on dry land](cinema-standard.png)

- Leave an opening and register the door center with `Street.data.doors.push({kind:'theatre',a,b,s:0,name:'Hall',landing:[50,1,120],cue:-5.7})`. The cinema uses red frames and popcorn. Offices have access control. Use `prop:'bouquet'`, `'coffee'`, `'book'`, `'boba'` or `'record'` independently of sign language. For a registered shop set `Street.data.doors.at(-1).prop='book'`.
- Align `cue` to entry. Exit follows about 5–6 seconds later. Check `visitAt(d,t)` for exact timing. The four doors stagger exits with `-5.75+i*0.68`. Guests from inner doors walk farther forward before splitting along the street. Look for canopy clipping and overlapping queues up close before framing the wide view.
- Ground highlights, marquee, facade and people should occupy one space. Inspect recognition from a distance and eye level, panels and props up close. Leave space ahead of the subject when following.

## Acceptance checks

For a lived-in street, add [actionChecks](review.md#check-an-action-at-its-contact-point) at the contact point of the main timed activity. Compare the strip to the intended [physical action](life.md#anchor-an-everyday-action) after capture. Check tap-only actions directly in the running scene.

When a landmark depends on an elevated feature add `"witness":[a,b,z]` to its place, on a visible physical surface inside that feature, e.g. a tower face halfway up its top tier. Use absolute elevation at that point, away from edges. The probe looks for matching static depth in a 7 × 7 neighborhood at the named view. Use the primary view where visible. Inspect all signature features manually even with a matching depth. Flat sites and activities use a visible signature and the corresponding close check or timed strip.

In `plan.checks` choose times and locations with unobstructed targets. Include at least one close view, for example `[{"place":"main","zoom":2.1,"time":3.5,"expect":["person","car","door"]}]`. Allowed targets are `person`, `car`, `bus`, `rider`, `door`, `water`, `ferry`, `passenger`, `seated` and `motion`. Use `"camera":"ferry"` for a check that moves with the ship. The default camera stays at the named place. Use `traffic:false` for truly car-free scenes and `population:false` for unpopulated scenes. Keep checks for every expected feature even when they fail.

```sh
# During edits use proof ./city --out ./local-01 --focus main
python3 "$SKILL/scripts/atlas.py" proof ./city --out ./review-01
```

Open board.png, the weakest original view and action strips. Use a new output directory for each revision. The proof command needs compatible Node.js, Playwright and Chromium. If Node 18 cannot load Playwright, use its matching runtime. Node 24 has been tested. Point `CHROME` to an existing browser executable if needed. Without these tools, manually inspect the same views in a browser and report the actual checks. Inspect [entry and street sheets](review.md#inspect-the-entry-and-the-streets-between-stops) alongside full-resolution stops, action strips and the [review checklist](review.md). Keep `study` on the calibration scene and omit `--release` there. Automated checks cannot establish authenticity or artistic quality.
