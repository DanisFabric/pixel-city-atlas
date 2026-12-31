# Reconstructing landmarks from photographs

When a landmark looks wrong, save the current view. Hide its label and compare it with a photograph from the same side. Describe a discrepancy that the next screenshot can resolve, such as a crown ray crossing an arm or a station's three arched windows reduced to a row of small openings. Address the most recognizable feature first.

## Choose a view for each question

| Question | Preferred evidence | Common mistake |
| --- | --- | --- |
| Footprint, orientation and street frontage | Site plans, aerial views and entrance maps from the same period | Treating an annex as the main building or a roof center as an entrance |
| Proportions and vertical sections | Dimensions, elevations and a distant view showing both top and ground | Including the pedestal in the statue's height or copying perspective distortion |
| Corners, depth and overlaps | An oblique view showing two adjacent faces or a walk around the structure | Repeating front details on the back or omitting wings, setbacks and overhangs |
| Ambiguous details | A close view plus a second lighting condition | Reading shadows as openings, glare as paint or temporary ads as permanent features |

Open the actual images. Use intersections, doors, text direction and asymmetry to detect mirroring and identify the visible side. Resolve conflicts by checking date, renovations and occlusion. Simplify unresolved parts and note the uncertainty. Label concept renderings as proposals. A front view alone leaves the rear unverified.

In the [landmark record](place.md), associate each key feature with a specific image or page, viewpoint and observation. Use existing `sources` and `observed` fields where available. Record artistic decisions and unknowns separately. Enlarging a feature by one pixel for clarity is an artistic choice.

## Translate an elevation into pixels

1. **Mark shared boundaries.** On one face, locate the ground, eaves, setbacks, base of the crown and highest point. Prefer measured dimensions. For points on the same plane in a nearly orthographic view, estimate relative height as `(baseY - featureY) / (baseY - topY)` and multiply by the target pixel height. Round shared boundaries once to prevent cumulative drift. Calibrate different faces separately before projection.
2. **Inspect the silhouette and gaps.** Temporarily hide color, lettering and window patterns. Check tips, notches, arches, clearance below walkways and changes in the roofline. Compress repetitive office floors first. Keep human-scale entrances and distinctive sections. If two arches merge at small scale, adjust spacing and contrast.
3. **Follow the structure.** Draw masses and openings before supports, windows and materials. Wrap steel ribs around curves, land columns on steps and cast shadows below overhangs. Suggest subpixel ornament with groups of light and dark pixels. Use engraved marks when inscriptions cannot be read.

## The Chrysler Building crown

Compare the [New York City Landmarks Preservation Commission photographs](https://www.nyc.gov/assets/lpc/downloads/pdf/presentation-materials/20200519/405-Lexington-Avenue.pdf#page=3) and [architectural study of the steel crown](https://smarthistory.org/van-alen-the-chrysler-building/). The first version had silver arcs but lacked the window rows beneath them. The corner eagles resembled square rods.

![Chrysler Building at a fixed camera position, original on the left and revised on the right](chrysler.png)

Narrow the seven curved tiers successively and join their ridges at the corners. Place triangular openings and radiating ribs along each arc. Restore the lower window rows. Project the eagles outward, retaining each beak's angular profile and underside shadow. Check tier separation from a distance and rib clearance across windows up close.

For a horizontal station, use window axes and bay widths. At [Grand Central Terminal](https://grandcentralterminal.com/commercial/), locate the three arched windows, clock and sculpture group in a [frontal photograph](https://en.wikipedia.org/wiki/Grand_Central_Terminal). Estimate canopy depth from an oblique view. At street level the canopy should naturally hide a passenger's head on entry. Recheck counts, placement and viewpoint for every new location.

## The face of the Statue of Liberty

Use a [full frontal view](https://commons.wikimedia.org/wiki/File:Front_view_of_Statue_of_Liberty_%28cropped%29.jpg) for the objects held, center of gravity and drapery. Inspect the parted curls, brow, nose and jaw in a [close-up](https://commons.wikimedia.org/wiki/File:Statue-of-Liberty-head-close-up-September-2014.jpg). The [National Park Service dimensions](https://www.nps.gov/stli/learn/historyculture/statue-statistics.htm) distinguish the statue, pedestal and total height.

![Statue of Liberty from the same camera, before on the left and after on the right](liberty.png)

- The original merged the eye sockets and cheek into a single shadow, making the face appear turned. Mark the hairline, eye line, base of nose, lips and chin at native resolution. For a nearly frontal face, anchor each row of values to the bridge of the nose. This example used 34 rows up to 23 pixels wide. Shift the centerline with the head's orientation.
- Separate the eyes with short shadows below the brow. Preserve a lit nose bridge and intermediate cheek tones. Keep a thin lip line and place the jaw shadow on the neck. Check for merged features at night. Verify shoulders, hand and tablet against the whole figure.
- Distinguish total features from visible ones. Draw crown windows along the visible arc. The seven rays emerge behind the band, with the raised right arm hiding some tips on the viewer's left. Preserve that occlusion in stills and live rendering.

Both comparisons show pixel map renders. Use the linked source material to judge real-world details.

## Verify in the district

- Fix world position, zoom, viewport, lighting, simulation time and random seed. Compare full views and matching details. If framing changed, keep an additional comparison at the old position. Check the revised version against photographs again.
- Walk past the entrance, canopy, underpass or pier. Look for heads through roofs, vehicles through walls, trees obscuring the subject and lights drifting at night. Update collision boundaries, occlusion heights, interaction points and lights after silhouette changes. Inspect frames on either side of unexpected disappearances.
- On phones, fit tall landmarks into the space between controls. Divide available width and height by the corresponding projected dimensions, take the smaller scale, leave a margin and center the camera on that visible space. Check the peak, identifying details and base. Hit-test their screen positions, then inspect translucent hints and canvas occlusion by eye.
- For each landmark record evidence, original discrepancy, actual change, verification and remaining simplifications. Where useful, create a local comparison slider with source links. Follow the [review checklist](review.md) for screenshots and delivery.
