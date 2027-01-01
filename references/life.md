# Pixel art and city simulation

## From silhouette to texture

- Distinguish districts by terrain, street width, corner types and skyline. Frame a station or landmark with foreground pedestrians, cross traffic and distant rooftops. Up close, door handles, wheels, window panes and gestures should read clearly. At a distance the street direction and landmark shape should survive with labels hidden.
- Use one consistent light direction. Keep tops brightest, separate sunny and shaded faces and add contact shadows under eaves, tires and feet. Cluster pixels for foliage, tiles and reflections. Limit sharp highlights to one or two pixels and keep broad ground surfaces quiet so people, windows and signals stand out. Use a logical pixel grid with smoothing disabled when scaling. Close exploration needs real layers and depth.
- Establish human scale first. In the calibration scene, people stand about 55 pixels tall, door clearance is about 60 and cars measure roughly 100 ground units. When compressing towers, retain street-level doors, windows and sidewalk widths. Use setbacks, window bands, equipment floors and roof rhythm to express height. Support roofs, sample curved surfaces in horizontal sections and check seams. Leave sky or buildings visible through trusses.
- Give each tree a stable seed. Build roots, trunk, branches and a canopy of varying density. Match local species and season. Check the final composite for blocked signs, entrances, bridgeheads and sculptures. Define vehicle types by axles, wheel arches, overhangs, beltline, roof and glazing. Recompute lights, lit faces, plates and wheel occlusion after turns.
- Share an elevation model among terrain, water and paths. Start bridges with shoreline and abutments, then add ramps, beams, piers, deck, railings and joints. Clip ripples to visible water. Sample one deck height curve under every pedestrian. Leave space below for boats, roads and shadows on separate layers.

## Anchor an everyday action

Study an actual use of the place. One local routine seen from the opening camera can tell the viewer more than many unrelated walkers. In an animated neighborhood, give the main street a shared activity and a contrasting rhythm on an ordinary connecting street. Choose each from the local references. Use the destination project's own drawing code and poses.

![In Shibuya, a customer reaches, crouches and leaves with the purchase](drinks.png)

Inspect the customer at the machine across all three views. Look for a specific change of ownership. Apply this level of attention to the local activity. The machine and costume belong to this reference.

| Phase | Draw and test |
| --- | --- |
| Approach | Identify the actor, intent and target. Walk to a reachable spot, turn and plant the feet. Sit with the hip on the seat and a clear knee path if appropriate. |
| Contact | Anchor the object to the same wrist used by the pose. Trace the shoulder, elbow, fingers and contact point in adjacent frames. Change the forearm with the hand. A glance alone cannot move an object. |
| Release | At the transfer frame both coordinates must agree. Give the object a single owner, such as a hand, a surface or another person. Show the receiving hand, a changed count or a visible response. |
| Consequence | Follow the same person or prop into the next task. Have a plausible way to recover the starting state. Check a full loop and a second trigger during recovery. |

A tap can start or influence the action. Verify a visible response with dialogue and overlays hidden. Stagger by role and use one scene clock. Test that pausing, seeking backward and following someone else preserve the state. Show independent uses of the street without forcing unrelated residents into synchronized motions.

For the featured exchange, use [fixed action strips](review.md#check-an-action-at-its-contact-point). Watch normal speed as well. Inspect the hand, the object and its new resting point, especially when a passerby crosses in front. Redraw any missing contact pose before adding secondary particles.

## Learn motion from a reference

Sample the supplied footage at normal speed and step through the changes of support. Note what stays still, what leads the movement and what follows. For a rider stopping, track the wheel contact, hips, pedal and supporting shoe separately. For a passenger boarding, track the ticket holder, the gap at the rail and the relative heights of the three walking surfaces. Use the local city's vehicles, clothing and signs. Keep the reference clip out of generated assets.

Save a matching camera and simulation time before changing the scene. If the figure reads poorly, check its native cell, the projected height on screen and the final depth-tested pixels. A crisp cell can lose its hands to the foreground, a scaled blit or a wrong pivot. Compare a short sequence after the fix. A single flattering frame can hide a sliding foot or a disappearing bag.

## Draw a person who can turn

Compare people at the same on-screen height. At Studio's 55–60 pixels, hide the colors first. A short jacket, wide coat and narrow skirt should still read as different silhouettes. Vary shoulder width, torso height, waist, arm reach and swing together. Studio uses six sets of proportions with a common foot anchor. Then add a recognizable hair shape, collar, hem and shoes. Separate the far sleeve from the near one by value. Preserve gaps between arms and waist, chin and collar, and the two shoes.

### Faces and expressions

![Five portraits in matching poses. The upper row shows uneven eyes, a heavy jaw shadow and tilted glasses. The lower row shows the corrections.](face-comparison.png)

The upper row shows why a large head can still be hard to read. On the waving figure a dark band crosses the lower cheek. On the next figure the bridge of the glasses drops between uneven lenses. Compare the lower row at native size as well as magnified.

1. Draw separate front, three-quarter, profile and rear head shapes. Cut the visible skin into the hair silhouette. Taper the cheeks into a continuous chin and tuck the ear under the hair. Use a warm skin shadow at the edge. Keep dark hair outlines out of the jaw. Check that a bob ends above the collar and a ponytail starts at the back of the skull.
2. Keep both eyes on one row. One pixel of vertical offset shifts a three-pixel eye by a third of its height. Turn by moving the pair horizontally. In `People.portrait`, the eye anchors relative to the head center are `[-3, 3]` facing forward and `[-1, 5]` turning right. Reverse the offsets for a left turn. Show one eye in profile and only the nape in rear views.
3. Try a 2 × 3 dark eye with a single light pixel, or a slimmer pupil for a different expression. Center each lens around its eye, join the bridge on one row and leave space between pupils and rims. Blink inside the lenses. Draw the mouth once, including the open smile during a greeting. Blink and turn the head without moving the jaw, collar or glasses independently.
4. Inspect [the full cast and four turns](people.png). Follow the same face through eight headings, a blink and a greeting. Check light and dark skin, glasses, hats and headsets against both bright glass and night windows. A tilted pair of eyes usually needs a shared baseline. A face that looks pinched even with the eyes hidden needs a new cheek outline.

### Walking and contact

- Advance the gait by distance. During support, move the sole backward in the sprite at the rate the body advances in the world. On recovery, roll off the toe, lift the heel, bend the knee and reach forward. Check the planted shoe against a paving joint at half speed. Shift weight over the supporting foot and let the opposite shoulder lead the wrist. Let loose hair and coat hems follow. At a stop, freeze the stride and use simulation time for breathing and blinks.
- Share the arm calculation between the drawing and carried objects. Studio paints each arm from `People.posture.at(id, heading, step, stop).arm(side)`. Use `handAt` in the scene to convert the same wrist to screen coordinates, including the idle lift. Watch a shopping bag or leash through a turn and a wait. Keep the same anatomical hand as it passes behind the torso.
- Stage a greeting as hand lift, wrist rotation, brief hold and return. Anchor the fingers to the moving wrist. Remove the fixed hand from the underlying pose. In the Shibuya portrait, an old V sign hung in midair as the hand lowered. An eight-neighbor flood fill of the opaque silhouette caught the detached pixels. Use this check for connected poses and exempt intentional gaps such as thrown objects.
- For a photo, keep the lens aimed at the subject while both hands meet the camera. Give neighboring people different phases. Place a bag in the same hand when the body turns and let the torso hide it on the far side.
- To sit, turn toward the seat, back up, flex knees and hips, then settle on the cushion. In Studio the foot anchor is at row 58 and the seated hip is near row 45. A 13-pixel seat lift aligns them. Rotate seat, feet and torso together on a vehicle. Draw a glance by moving the head relative to the torso. Check the near armrest, far shoulder and heel from both sides. Reverse the transfer before walking out.

## Bicycles and similar vehicles

Use the same portrait drawing for walkers and cyclists. Check that helmet straps clear the eyes and the head can glance toward a signal while the hands stay on the grips. Work from the wheelbase and the rider's contact points. Anchor both tires, saddle and grips. Place opposite pedals half a revolution apart and solve hip–knee–ankle reach for each pedal. Bend the near and far knee forward. Account for spoke rotation, chain side, shadows and depth when reversing direction. Test narrow clearances with a basket or delivery box attached.

Studio keeps the rider's outfit and equipment across block boundaries. The first 16 frames span a crank revolution. Braking shifts weight off the saddle in frames 16–19. Frames 20–22 plant a shoe and glance at the signal. Frames 23–26 lift the foot and push away. Use route progress to drive cadence, speed and braking for transitions, and elapsed time for the glance. Keep pedals still at red. Match cadence and traffic rules to local vehicles.

## People and facilities

- Map standing areas, walkable edges, exclusions, crossing phases and safe waits. Distribute people by location and time. Avoid repeating outfits close together. Tie identity to a route and trip so it persists through panning, culling, turns and store visits. Drive gait by distance, blinks and pauses by elapsed time. Slow and change supporting feet before reversing.
- Connect doors, fare gates, signals, stops and human actions through state transitions. For a shop, approach, trigger, open fully, cross the threshold, dwell inside, exit, leave and close. Compare shoulder and door widths in the same units. Set the trigger distance from walking speed and opening time. Trigger on exit too. Keep the door open until the occupancy zone clears. Combine overlapping requests and reopen from the current position on repeated taps. Separate interior masks, front and rear walls and canopy depth. A new carried item can show a completed purchase.
- Use a shared signal clock. Hold conflicting traffic during pedestrian phases, allow clearance time and space vehicles behind stop lines. One timetable drives train braking, door opening, alighting, boarding, closure and departure. Share anchors among tracks, stairs, platforms and passengers. Preserve follow identity indoors or underground. Show the wait or level change and return smoothly. Prioritize visible, accessible entrances with activity.
- Sample entity outlines over time at stops, turns, close passes and occlusions. Resume interrupted motion from the actual last position. At endpoints, slow, shift feet and move to the return lane before leaving. Sample people and companion animals separately and limit leash length. Check shoulders and feet as pedestrians pass. Resolve collisions while preserving plausible street density.
- Start with a natural group formation. A duck and ducklings can follow curved paths at staggered phases, steer around a tap from their current positions and restore spacing within the water. Attract fish to the actual food landing. On repeated feeds, turn from current swimming positions. Check the entire path against water boundaries and impose plausible speed limits. See [water and wakes](water.md).
- Tie small events to the place. Someone checks a phone while waiting, pockets it at a station entrance or folds an umbrella beneath an awning. Match fish feeding, stadium cheers and crossing cues to actual facilities and local evidence.

For crowds, establish where people go after crossing before increasing their number. See the [Shibuya case study](shibuya.md) for dispersal, boarding queues and prop transfers.

## Sound, lighting and scale

- Separate event sounds, ambient zones and moving sources. Honor playback defaults and explicit mute. Calculate distance and direction from the camera center. Approximate ground distance with `hypot(dx,2*dy)`. Smooth attenuation, panning, gain caps and fades prevent pops at boundaries. Deduplicate one-shot events by entity ID and trip count. Limit concurrent sources by priority, reduce fine detail when zoomed out and transition smoothly on follow, map changes, pause and backgrounding.
- Keep music and spatial effects on separate buses. See [city soundtracks](music.md) for switches, revisits, audio unlock and previews. The templates include no music tracks.
- Give glass, light boxes, interior windows, brake lights and walls distinct nighttime responses. Light nearby paving and passing pedestrians. Preserve facial detail in darker scenes. Switch lighting at a fixed simulation time for comparison.
- For small scenes, precompute static colors, height and lighting. Cache poses and vehicle models. For large areas use visible tiles with padded edges. Sample neighboring shadows before cropping. Store RGB, lossless height and material bits separately. Share geography and walking networks, load a margin around the viewport and evict according to memory budget. Display destinations after decoding. Defer distant animation and unused audio at startup.
