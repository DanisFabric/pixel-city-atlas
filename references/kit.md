# Offline district tools

For a new city start with `assets/studio/` and the [Studio guide](studio.md). Both runtimes support the geography tools below. Builds and geographic checks use the Python 3 standard library. By default, `new` checks and installs missing [NB3 skills](nb3.md). Add `--offline` for fully offline initialization.

Set `SKILL` to the absolute directory containing `SKILL.md`. The builder inlines the project's modules and plan into `index.html`, which opens directly in a browser. Edit the project copy. Rebuilding replaces a generated page carrying the builder marker. Customize the interface in `shell.html` and adapt packaging if you add dependencies.

```sh
python3 "$SKILL/scripts/atlas.py" new ./city
python3 "$SKILL/scripts/atlas.py" project ./anchors.json --span 1300 --plan > ./layout-draft.json
python3 "$SKILL/scripts/atlas.py" check ./city
python3 "$SKILL/scripts/atlas.py" build ./city
```

The default `new` creates a fictional district with full-size people, streets and a ferry. Add `--waterfront` to start at the pier. For a minimal legacy example use `new ./corner --compact` or `new ./quay --compact --waterfront`. These use `assets/block` and the `assets/waterfront` variant. Existing projects keep the same build command. The two runtimes expose different interfaces for characters, doors and water.

## Geographic tools

- `project` accepts JSON with a `places` array. Supply at least `id` and `geo:[latitude,longitude]` for real points. It uses a local approximation to suggest centered `[a,b,0]` coordinates keyed by ID. Add `--plan` to merge proposed `at` values into a complete plan, preserving existing z, evidence, fictional points and camera offsets. Redirect to a new file to protect the input. Fill in names, evidence and bounds. Check scale and overlap before updating `plan.json`. The span is the target ground extent in drawing units. Rerun `check` after moving or compressing points. Existing engines can export temporary JSON in the same format.
- `check` validates the data contract. Real places need sources and observable characteristics. Reserve `fiction:true` without geographic coordinates for fictional exercises. Keep unverified drafts separate. The script cannot visit sources, judge their authority or inspect their images.
- `build` runs checks and validates world bounds. The rows of `axes` give the east and north components on the ground, defaulting to `a-b` and `-a-b`. Supply a matching matrix for rotations or different projections. Elevation and camera offsets are excluded. By default, comparisons within 15 meters on an axis count as near ties. Set `toleranceM` to match the evidence. Output distinguishes point pairs, compared axes and ignored ties.
- Optional `routes` compare the reference order `expected` with actual or exported `stops`. Optional `joints` check 3D gaps between adjacent segments. Export endpoints from geometry to make the measurement independent of the target. The script cannot determine walkability, detect all wall crossings or evaluate the full render.
- Both templates use a static buffer for the entire district, limited to 16 million pixels. Use a tiled approach or reuse `check` in another runtime for larger maps. Set `aim:[dx,dy]` relative to the projected ground anchor. Negative y moves up. Include roofs and viewport edges in `bounds`.

This fictional practice plan uses compact dimensions. For real places, remove `fiction` and add `"geo":[lat,lon]`, `"sources":["map URL","photo URL"]` and `"observed":"visible shape and orientation"` with actual values.

```json
{
  "title": "Quay study", "lang":"en",
  "bounds":[-1200,-800,2400,1600],
  "axes":[[1,-1],[-1,-1]], "toleranceM":15,
  "places":[
    {"id":"dock","name":"Dock","at":[0,0,2],"fiction":true},
    {"id":"gate","name":"Gate","at":[200,0,2],"aim":[0,-92],"fiction":true}
  ],
  "routes":[{"name":"Waterfront","expected":["gate","dock"],"stops":["gate","dock"]}],
  "joints":[{"name":"Ramp to deck","end":[12,2,22],"start":[12,2,22],"tolerance":1}]
}
```

## Legacy compact API

This section applies only to `--compact`. For default projects use the [Studio API](studio.md).

Replace example IDs, buildings, streets and activity together in `plan.json` and `scene.js`. Derive buildings, doors, paths and sound sources from `places[id].at`. Keep `paintCity(places)` and `animateCity(t,places,actors)` with t in seconds. Cover the full pannable surface in the first function to avoid black edges. Use a drawing function per landmark and `Pixel.seed(stableInteger)` per region.

| Module | Coordinates and behavior |
| --- | --- |
| Pixel | `proj(a,b,z)` returns `[a-b,(a+b)/2-z,z]`. Combine `0xRRGGBB` colors with `bulb`, `neon` or `cold` using bitwise OR. Height rises from zero. At a shared projection, the higher pixel wins. Tile bounds use signed projected world coordinates. |
| Pixel | `box(a,b,z,w,d,h,top,sunny,cool)`, `flat(a,b,w,d,z,color)`, `wall(side,a,b,z,w,h,color)`, `cyl(a,b,z,r,h,color)` and `disk(a,b,z,r,color)`. Side 0 runs along +a, side 1 along −b. |
| Pixel | Use `line([a,b,z],[a,b,z],color,width)` and `face([[a,b,z],...],color)` for lines and convex faces. Triangulate concave polygons. `plot(x,y,z,color)` uses projected coordinates. The font covers uppercase Latin letters, digits and a few symbols. Rasterize other text from local fonts or draw it and check missing glyphs. |
| Water | `Water.color('lake',0x218495)` gives a material color for `flat`, `disk` and `face`. See [Water and ferry service](water.md) for waves, static reflections and tap ripples. |
| Buildings | `building(a,b,w,d,upperFloors,wallColor,trim,sign,style,sideSign,stripes)` and `office(a,b,w,d,floors,accent,title,style)` suit infill about 140–230 units wide and deep. For landmarks use `facade(side,a,b)` with `panel`, `slab`, `point` and a custom roof. Find generated doors in `Buildings.entrances` and verify access. |
| drawTree | `drawTree(a,b,type,variant,height,size)`. Types 0–4 are broadleaf, narrow, flowering, sapling and palm. Variants range from 0 to 2. Pass lean, height and scale for palms. |
| actors | `person(a,b,z,id,row,frame)` offers 40 editable characters with foot anchor `[32,58]`. Rows 0–7 have 12 walking frames per direction. Rows 8 and 9 are idle and blink. Row 10 has seated frames 0–2 and row 11 action frames 0–3. The scene supplies seat positions. |
| actors | `walk([a,b,z],[u,v,h],id,t,speed,lane)` travels back and forth on a straight line with linear slope. `car(a,b,z,id,reverse)` draws along a. Control traffic in `scene.js`. Transform parts and lighting for new directions. |
| actors | `visit(a,b,z,id,t)` demonstrates a visitor and automatic door facing +b. Realign door width, approach and return paths for other facades. This runtime lacks built-in pathfinding, trains, audio and click-to-open doors. |
| atlas | Run `atlas.seek("id",seconds,mood)` to pause and redraw for day (0), dusk (1) or night (2). `atlas.state()` returns time and camera. The selector follows place order. Controls support dragging, wheel, pinch, keyboard, pause and reset. Tap water and pause to study ripples. Seeking clears transient ripples. |

Check each camera target before expanding. Add a city index, routes, follow mode, floor selection, shop interactions or sound as needed. Preserve offline opening. Test hosted and single-file versions separately when delivering both.
