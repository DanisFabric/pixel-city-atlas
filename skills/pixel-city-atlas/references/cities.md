# Adding a city to an existing atlas

Use this guide when a user wants another city on the same page or a new destination such as an island or harbor. Locate the host's city registry, projection, static drawing, simulation, controls, build and test entry points. Keep its runtime. The bundled street template demonstrates one city.

## Define the extension

Save one native host crop of a comparable subject before coding. Match person height, heading, zoom and lighting. Keep proven renderers for compatible cases. For a new angle or interaction, test the replacement beside this crop and in its most difficult real lane or entrance before expanding. Include the new city ID in traffic, contact and integration tests. A passing test for other cities proves nothing about the new scene. Use equivalent screenshots and object traces where Studio hooks are unavailable.

- Administrative boundaries, land and visitor access may differ. Identify the main district and destinations reached by boat, transit or foot. Give a new island a shoreline, berth and return route. Mark the limits of exploration on overview maps.
- First implement a continuous route that exposes likely problems. Try a tower entrance to a pier via a promenade, or a train platform to a diagonal crossing via stairs. Test entry, turns, arrival and return before adding more stops. The selector, geographic map, pixel map and camera should all reach the same destination.
- Establish bounds and axes. Use [geographic checks](place.md) for main axes, diagonal streets, banks and bearings. Recheck links across independently compressed districts. Correct bearings can still hide buildings over roads, merged islands or backward piers.

## Separate location data and runtime state

| Layer | Store | Common pitfalls |
| --- | --- | --- |
| City registry | Stable ID, local name, icon, entry point, asset root, default stop and optional theme | Array positions change. Restore links and saves by city and place ID. |
| Geography and scene | Coordinates, axes, bounds, ground anchors, camera offsets and reachable levels | A roof, torch, photo subject and entrance can be far apart. Plot anchors on the map and adjust framing independently. |
| Local facilities | Stops, street scenes, routes, doors, schedules, sounds and lights | Hide ferry controls in landlocked scenes. Use local modes of travel, stops and icons. |
| Runtime | Camera, follow target, pause, clock, events, audio and caches | Volume and lighting preferences may persist. Isolate boats, queues, ripples, hints and pending events by world. |

## Switch in a consistent order

1. Resolve the requested city, place or scene and lighting. Use host defaults for missing options. Fall back to a visible valid destination for unknown IDs. Route deep links and menu selections through the same logic.
2. Increment a request counter. Load metadata, critical sprites and first-view resources. Before every asynchronous write, check both the counter and scene identity. During a quick A → B → A switch, only the latest request can commit. Keep a usable city or a retry path on failure.
3. Swap bounds, grid dimensions, projection, menus, audio and interaction data together. Clear old follow targets, timers and touch pointers. Fade out old sources. Key caches by city and tile coordinates or by scene instance. Repeated tile names, door numbers and actor IDs must stay local.
4. Clamp the camera to the new world. Wait for the target to render before dismissing loading feedback. A menu change writes history once. Back and forward restore state without writing again. Clear stale place parameters. Check controls and markers both ways on phones.
5. For hosted and single-file builds, keep script order, server allowlists, asset paths and inline packaging in sync. The hosted app can fetch tiles by viewport. Include every promised offline city and audio file in the standalone build. Inspect actual production files and restart local servers that retain old allowlists.

## Cross-city checks

- On Liberty Island, frame the statue, walking paths, pier and onboard view separately. Keep the water visible on the geographic map. Follow the ferry so the gate is visible at berth and both boat and statue fit during the circuit. Verify routes and stop order with operator information.
- In [Shibuya](shibuya.md), check trains, platforms, exits, waiting and crossing on one time and position model. Verify levels and connections first. Preserve passenger identity during floor changes and update the visible layer and follow camera. Projected crossings alone create no passage.
- Start a default theme only after a successful scene change. Deep links should play the destination's music directly. Give track requests their own sequence so an old decode cannot take over. Verify selection, mute and revisits with the [audio checks](music.md).
- Pick an interactive landmark in the original city for regression testing. Switch while the map is open, following a person or watching a ripple. Return and explore. Test narrow screens, nighttime deep links, rapid changes, initial load failures and offline reloads as applicable.
