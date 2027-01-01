---
name: pixel-city-atlas
license: MIT
description: "Build or refine explorable isometric pixel cities based on real places. Use for a new district, a walkable map, an additional city in an existing atlas, or corrections to landmarks, street life, waterfronts and transit. Includes an offline browser engine, NB3 Pixel Craft integration for custom art, and guidance on spatial audio and city-specific soundtracks. For individual sprites, ordinary map lookups or travel advice, choose a more specific workflow."
---

# Pixel City Atlas

Build a recognizable place with a street worth following. Take responsibility for inspecting and repairing the first delivery within the same request. Match the user's medium, extent, era and language. Answer questions at the requested level. Resolve `$SKILL` to this directory and keep scripts, assets and references together. Read only the relevant sections.

## Choose the smallest useful starting point

- **Existing atlas or refinement.** Keep the host's projection, runtime and build. Follow [city integration](references/cities.md). Save the weakest view plus a mature scene at equal person height. Reuse compatible rendering and motion code. Verify equivalent quality whenever replacing it. Edit sources and regenerate affected outputs. Test the city round trip.
- **New interactive scene.** Default to an offline, touch-friendly 2:1 isometric browser map with English controls. Run `python3 "$SKILL/scripts/atlas.py" new ./city` in a new or empty destination. Start with [Studio](references/studio.md) sections “Complete a local street corner first”, the relevant API and “Acceptance checks”. Inspect [street quality](references/street-standard.png) or [pier quality](references/pier-standard.png) at native scale. Compare at least one mature example. Usually edit only plan.json and the two callbacks in scene.js. Retain the engine, lighting, 27 props, koi, walkers and vehicles. Replace study geometry, signs, routes and routines with locally authored work.
- **Other formats.** Use [projection tools](references/kit.md) as needed. For stills preserve depth and framing. For video use the requested aspect ratio and one clock for motion and audio.
- **Small trial or repair.** Work on one complete difficult corner plus a connecting street, reuse an existing project or the offline engine and run focused checks during edits. Keep full requested scope for actual city commissions. Avoid regenerating unrelated blocks, art, music and test cities.

## Ground the scene before scaling up

1. For real places follow [maps and photographs](references/place.md). Verify a map and actual photos. Record links, date, observed features, uncertain details and artistic compression. Check street order, both axes, banks, entrances, elevation and traffic side. Separate ground anchors from camera aim.
2. Pick the highest-risk view first. Combine a local silhouette, a traversable seam (curb, pier, gate or bridge) and a complete local action. Identify what would make each fail. Compare geometry with real references and pixel craft with the host or Studio. Reuse techniques while deriving architecture and street life locally.
3. Use [landmark reconstruction](references/landmarks.md) for distinctive structures. Record specific visible features in each stop's `signature`. For a distinctive raised feature add a Studio `witness` as described in [acceptance](references/studio.md#acceptance-checks). Check recognition without labels. Give the reverse side and ordinary neighbors equal care. For shops and homes follow [regional frontage](references/frontage.md).
4. Check the corner up close and at opening zoom before extending a route. A neighborhood needs a connected walk. For a large city distinguish the overview from explorable districts.

## Make and test only the subjects present

- For new art follow [NB3](references/nb3.md). Studio new runs discovery and installation. Else use `python3 "$SKILL/scripts/nb3.py" ensure` when allowed. Open the relevant returned skill and apply it (scene for scale, paperdoll for outfits and contact, character for turns and pets, prop for small objects). Use status and new --offline when installation is unavailable. Skip installation for discussion, checks and rebuilds. Preserve offline playback and credit actual usage.
- Keep native pixels. Standing people are about 55–60 logical pixels high. Scale the camera. For [people](references/life.md), check faces through turns, foot support and the same identity through approach, touch, response and departure. Use [actionChecks](references/review.md#check-an-action-at-its-contact-point) for featured timed actions. Compare [cast](references/people.png) when changing poses.
- For motor traffic use [vehicles](references/vehicles.md). Preserve axles, glass, tire contact, shadows and lit faces at every heading. Use roadCar for bends. Follow a vehicle through the hard seam. For busy crossings see [Shibuya](references/shibuya.md).
- For [water](references/water.md) inspect reflected hull, wake history, shoreline clipping and boarding continuity. For [music](references/music.md) honor existing audio choices, original city themes, mute and switching. Leave silent projects silent on visual changes.

## Decide when to deliver

Run `python3 "$SKILL/scripts/atlas.py" proof ./city --out ./proof-01` for a finished Studio project. It builds, captures and verifies the current page. During edits append `--focus STOP_ID` with a fresh output folder. A focused sample or source check alone cannot certify delivery. In other engines or without Playwright, gather equivalent evidence where possible and state any limits.

1. **Inspect** board.png first, then the full weakest frame, relevant contact strips and any ambiguous subject. Use the [review criteria](references/review.md) for applicable subjects. Compare default desktop and phone entry, ordinary street, named signatures, native subject and complete movement. Check the delivered entry, pause, pan, resume and changed audio.
2. **Repair** missing landmarks, weaker replacement art, impossible contact, unfinished approaches and broken motion before delivery. Revisit the same camera, time and light, then an adjacent view. Keep failed examples. Never drop promised features or route around a failing check. Repeat for material defects without waiting for user feedback.
3. **Report** the runnable result, controls, scope, references and strongest remaining limitation. Distinguish automated checks, observed visual evidence and unverified items. Respect explicit iteration counts. Keep installs, commits, publication and sharing within authorization.
