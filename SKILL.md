---
name: pixel-city-atlas
license: MIT
description: "Build or refine explorable isometric pixel cities based on real places. Use for a new district, a walkable map, an additional city in an existing atlas, or corrections to landmarks, street life, waterfronts and transit. Includes an offline browser engine, NB3 Pixel Craft integration for custom art, and guidance on spatial audio and city-specific soundtracks. For individual sprites, ordinary map lookups or travel advice, choose a more specific workflow."
---

# Pixel City Atlas

Make a place recognizable from its street layout, skyline and everyday activity. Carry forward the visual scale and review methods developed for Silicon Valley, Manhattan and Shibuya. Let the new location determine its terrain, buildings, travel patterns and pace.

## Run in the current agent

- Resolve `$SKILL` to the directory containing this file. Keep `scripts/`, `assets/` and `references/` together. Run commands from the user's workspace and pass the script's full path. If the host uses a fresh shell per call, set `SKILL` again or substitute its absolute path. Use the available Python 3 launcher, such as `python3` or `py -3`.
- Use the host's file, terminal, map, browser and media tools where available. Read linked guides by relative path even when the host has no skill dispatcher. A local checkout works the same way. If a tool is unavailable, use supplied materials or the offline kit where possible. Clearly separate source checks from browser checks and identify any unverified geography.

## Define the scope

- Honor the requested medium, language, period, boundaries and technology. For an existing project, find the source scenes, coordinate system, interaction code and build entry point. Edit the sources and regenerate the affected outputs. For a question or planning request, answer at that level.
- For an open-ended request to explore a pixel city, default to a local browser experience with a 2:1 isometric view, desktop controls and touch support. Use English for the starter interface unless the user specifies another language. Match the user's language in conversation and use accurate local place names. Adapt the workflow for a still, video, game or existing engine.
- State the area and date represented. For a whole city, combine an overview with connected streets in selected districts. For a neighborhood, complete a walkable loop first. Identify which areas are explorable and which appear only on the overview.

## Use NB3 Pixel Craft for new art

Read [NB3 creation and import](references/nb3.md) when starting a city or creating characters, actions, animals, props, plants or scenes.

When installation is allowed, run `python3 "$SKILL/scripts/nb3.py" ensure`. It discovers existing tools, reuses complete installations, installs missing skills from the pinned upstream repository and checks them again. The default `atlas.py new` runs this step too. Skip installation for discussion, geography checks, music, deployment, rebuilds and playback.

Open the relevant `SKILL.md` files at the returned paths and apply the selected tools or techniques to the work.

| Task | Skill |
| --- | --- |
| Start a city, establish scale and plan scene layers | `nb3-pixel-scene-craft` |
| Dress people, animate everyday actions and fit furniture | `nb3-pixel-paperdoll-craft` |
| Create eight-direction characters or four-legged pets | `nb3-pixel-character-craft` |
| Make street furniture, plants, small animals and loops | `nb3-pixel-prop-craft` |

Choose and combine these as needed. Import custom art into the project separately. Keep the 27 built-in props, koi, pedestrians and vehicles available, and preserve offline playback. Check the rendered result and report what you actually used. If installation is disallowed or unavailable, use the read-only `nb3.py status` and `atlas.py new ./city --offline`. Explain the limitation and continue with available tools. Automatic installation does not include paid services or uploads.

## Establish the geography

1. For new work, expansion or corrections, read [Maps and photographs](references/place.md). Inspect official plans and photos from multiple angles. Record sources, visible features, orientation and simplifications for each key landmark. Separate current conditions, historical layouts, construction and proposed designs. Simplify uncertain areas and label any invention.
2. Lay out shorelines, lanes, entrances, stop order and level changes before adding height. Store geographic points, ground anchors and camera offsets separately. Check coordinates against the actual street network. Match local traffic conventions, pedestrian rules, transport and signage.
3. For a distinctive building, bridge tower or statue, especially when a likeness is questioned, follow [Landmark reconstruction](references/landmarks.md). Compare the whole silhouette and close details, including proportions, openings and occlusion. Verify the changes in the final scene from the same camera position. Distinguish observations from artistic choices.
4. Finish one street corner first. Zoom out to test recognition and zoom in to follow an action. Expand once both views work. Vary buildings by district and open on a readable neighborhood view with room to explore.

## Build the experience

- **Existing atlas.** Read [Adding cities](references/cities.md) before extending navigation or adding a crossing. Connect one landmark from the city selector through to its rendered view. Retest round trips to existing cities.
- **New browser project.** Read [Standalone studio](references/studio.md) and inspect its two benchmark images. Run `python3 "$SKILL/scripts/atlas.py" new ./city` in a new or empty directory. Keep the native engine and replace the fictional study's plan, buildings, streets and daily routines. A renamed study is still a demo. Build a locally distinctive skyline, visible threshold, correctly scaled people and vehicles, and a complete interaction before expanding. Existing engines can use just the [projection and geography tools](references/kit.md).
- **Neighborhoods and daily life.** For residential streets, markets and shop rows, follow [Local building standards](references/frontage.md) and inspect its two contrasting renders. Derive the construction families, dimensions, materials and signs from local evidence. Author the building components in the new project. Reuse the rendering primitives. Treat bundled architecture as calibration only. Check the first corner and an ordinary connecting street with signs hidden.
- **Scale.** Standing figures are about 55–60 logical pixels high and cars about 130 wide. Preserve tires, gestures, handheld objects and contact shadows. Adjust the camera, street lengths and district boundaries to fit landmarks. Downsampling sprites before drawing destroys this detail. Inspect desktop, phone and close views through the start and end of actions.
- **People and motion.** Use the [portrait examples and motion guide](references/life.md#draw-a-person-who-can-turn). Compare silhouettes at equal height, then inspect the jaw, eyes, glasses and expression across turns. Follow one identity through contact, release, recovery and occlusion. Compare the [Studio cast](references/people.png) with the new project's `people.png` and check the actual street at walking speed.
- **Street life.** When daily life is central, [stage a local action](references/life.md#anchor-an-everyday-action) with a visible approach, physical contact and consequence. Verify the moving hand or tool, transferred object and response in [fixed action strips](references/review.md#check-an-action-at-its-contact-point). For Studio, include `actionChecks` for the featured timed interaction. Fit routes, bridges, traffic and spatial sound to the local setting. Keep compatible host tools. Record asset sources and credits. Check for leftover music, signs, logos or fictional transit from the previous location.
- **Busy stations and nightlife.** Use the [Shibuya case study](references/shibuya.md) for intersections, storefronts and lighting. Compare entrances at a fixed camera position. Follow a pedestrian through two signal cycles, including the wait, crossing and onward route.
- **Water and boats.** Read [Water and ferry service](references/water.md). Fit the hull, landing, passenger paths and gates together. Tie a turning boat's reflection to its current waterline and its wake to earlier headings and speeds. Try `new ./quay --waterfront` and follow one passenger from the queue to a seat and onto the next pier.
- **Sound.** For requested music or an atlas that already has it, follow [City soundtracks](references/music.md). Compose an original theme for each place and select it by city ID. Test direct links, switching, revisits, mute and audible loops. Keep silent projects silent when changing visuals alone.
- **Interaction.** Let someone approach a facility along a valid path, trigger a response, complete an action and leave. Share positions and time among doors, lights, optional sound and follow cameras. Add locally meaningful variations. Keep the view clear of unnecessary game objectives or overlays.
- **Stills and video.** Preserve framing, spatial relationships and depth in stills. Render requested videos from one simulation clock so movement and audio stay in phase. Use the requested aspect ratio.

## Verify delivery

For a finished standalone city, run `python3 "$SKILL/scripts/atlas.py" build ./city` and `python3 "$SKILL/scripts/atlas.py" review ./city --release`. Use the [screenshot procedure](references/studio.md) and inspect the [actual opening and adjacent streets](references/review.md#inspect-the-entry-and-the-streets-between-stops) on desktop and phone. Revisit the weakest panel after correcting it. Keep the city's own camera checks, action times, references and rebuildable sources.

Follow the applicable [review checklist](references/review.md). Inspect the final composite at the same camera position after each fix. Listen through transitions and loops for audio changes. Check before, during and after motion, including pause, pan and resume. Test the delivered entry points and packaged build. If the user specifies iteration counts, record what each pass found, changed and verified.

Deliver the runnable work, concise controls, evidence and remaining simplifications. Identify confirmed details, inferences, artistic changes and anything untested. Keep dependency installation, commits, publishing and external sharing within the user's authorization.
