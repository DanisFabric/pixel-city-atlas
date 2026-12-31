# Building a dense station district in Shibuya

When a scene feels rough, inspect one frame and one complete action. Match on-screen person height between cities. From afar, look for a recognizable skyline and street layout. At midrange, inspect how buildings meet the ground. Up close, follow a person past the corner. The first Shibuya scene lacked depth at street level and destinations beyond the crossing. It needed both before more people or billboards could help.

## From exit to street corner

- Choose a time and walkable area. This study depicts a springtime station district in 2025–26. It compresses slopes, floors, platforms and schedules and omits construction detours. Use the [local guide](https://www.gotokyo.org/en/story/walks-and-tours/shibuya/index.html) for districts. Compare [JR's station map](https://www.jreast.co.jp/en/e/stations/e808.html) with [Tokyu's plan](https://www.tokyu.co.jp/railway/station_map/pdf/ty01-shibuya_2.pdf) for tracks, platforms, exits, overpasses and ground level. Recheck other places and dates.
- Draw walkable space for each level. Link heights only by stairs, ramps, elevators or verified passageways. Place exits and major footprints before small shops. Two stores originally occupied the same parcel as Tower Records. Test footprints, eaves, door clearance and queue space to catch conflicts a center-point check misses.
- Separate ground bearings from screen projection. This study points a east and b south, uses `[[1,0],[0,-1]]` for geography and still renders with `x=a-b, y=(a+b)/2-z`. Mark north on a hand-drawn index. Verify stops against actual axes, then check continuity at thresholds and curbs.
- Locate stops, close-ups and nearby hints separately. A Dogenzaka ramen stall once displayed Hachiko Square because the camera was closer to Hachiko. Give close-ups their own area name and range. Frame a full tower inside the usable width and height between phone controls. Target its observation deck separately.

## Make storefronts usable

| Symptom | Treatment in this scene | Inspect |
| --- | --- | --- |
| Every building looks like a box with a screen | Give QFRONT a folded corner, shelves, doors, second-floor cafe and vertical mullions. Distinguish [MAGNET](https://magnetbyshibuya109.jp/floor/) with its corner facade, rails and terrace furniture. | Hide advertising. Check recognition and depth between customers and window frames. |
| Towers lack identity | Wrap SHIBUYA109 lettering and posters around its cylinder. Keep Hikarie's setbacks and pale vertical structure. Use ribs, glass edges and roof profile for Scramble Square. | Check small silhouettes, signs at corners and actual connections between stairs and walkways. |
| The crowd hides the entrance | Connect curb, tactile paving, threshold, lanterns, counter and waiting area. Place staff, customers and reachable objects before setting canopy height. | Hands can reach devices, seats face the counter and actions remain legible through foreground occlusion. |

Separate interface language from signs in the street. Verify local spellings of Shibuya and the Hachiko exit. Render each sign with an appropriately licensed font that covers its glyphs. Retain source text, glyph masks and a rebuild method. Rebuild without that font available and check for missing, reversed, squeezed or illegible characters. Identify original posters and screen animations as artistic choices.

![QFRONT from a fixed camera at the same simulation time, showing light on storefronts, glass and pavement by day and night](neon.png)

Anchor lights to actual doors, illuminated signs or screens. Distinguish emissive surfaces, glass, ordinary walls and light-receiving ground. Limit each pool of light in radius, direction and height. Switch lighting at a fixed time. Check reflected color on pavement and glass while retaining signals, crosswalks, faces and feet.

## Let the crowd gather and disperse

![Pedestrian phase on the left and vehicle phase after the road clears on the right](crossing.png)

1. Trace the ends and width of each crosswalk from [road marking references](https://trafficnews.jp/post/122022). This scene has four perimeter crossings and one diagonal from Hachiko Square to QFRONT. Resist adding another diagonal for symmetry. Use local left-hand traffic and stop lines. Verify allowed directions and compatible phases.
2. Derive pedestrian release, clearance, vehicle phases and light colors from one clock. Set the last start time so the slowest walker can finish the longest crossing. Before releasing traffic, check the last foot has left the conflict zone. Include vehicle overhangs.
3. Map waiting, entry, dispersal and the next queue at each corner. Route people around signals, planters, statue benches and angled facades. Let them visit a window, meet someone or get coffee before leaving by another edge. The study staggered 56 people through a 14-segment loop. Recalculate counts and timing for the actual street width, walking speeds and standing area.
4. Presample fixed loops on district entry. Separate walkers by foot spacing, distribute lateral shifts over adjacent samples and constrain positions to walkable space. Rejoin segment endpoints after smoothing. Accumulate the adjusted distance for gait. Plant feet at stops, turn gradually and keep follow identity independent of the current crossing.
5. Reuse each platform door position for its animation, exit aisle and queues on both sides. Stop in alignment, open fully, let passengers exit, board, clear the threshold, close and depart. Leave overflow passengers for the next train. Identify riders by trip and queue position. Preserve state across camera changes and culling.

## Synchronize people and props

![Friends at the Hachiko statue pose for a picture and walk together to review it](hachiko.png)

Anchor the photographer and companion to the [Hachiko statue](https://www.gotokyo.org/en/spot/86/index.html) pedestal. Establish camera direction, waving position and hand contact. Schedule lowering the camera, approaching, turning to see the picture and parting. If an awning hides the photographer, adjust staging or framing while preserving depth.

![One customer chooses a drink, bends to collect it, steps aside and takes a sip](drinks.png)

Record local coordinates, orientation, gesture and prop ownership at each key moment. A can goes from the machine to the tray to the hand. Draw it once at any instant. Tie the button response, drop sound and gesture to one event. A hand holding a bag, camera or drink cannot simultaneously raise a phone. For shared rigs load clothing and actions by city. Verify directional frames, seated poses and follow portraits. A repeated ID should recover the local appearance after switching.

**Review at three scales.** Watch at least two complete signal cycles for stranded people or traffic conflicts. Follow one full trip through every segment transition and check identity, feet and heading. Compare frames before and after hand contact, full door opening, two-person meetings and loop resets. Paused redraws and panning away and back should preserve state. The character stories are dramatizations. Verify landmarks and roads separately against real sources.
