# Using NB3 Pixel Craft in Atlas

Atlas handles research, coordinates, projection, cameras, simulation and packaging. NB3 supplies tools for characters, actions, props, animals and scenes. Keep the 27 built-in props, koi, pedestrians and vehicles. Use NB3 for local details such as a florist's uniform, watering plants or goods at a market stall. Plan the relationship between each action and its surroundings before preparing artwork.

## 1. Locate skills and tools

Keep `SKILL` set to the absolute path of Pixel City Atlas. Use separate variables for NB3 so its examples cannot overwrite the Atlas path.

```sh
U="$SKILL/scripts/nb3.py"
python3 "$U" ensure
python3 "$U" status
SCENE="$(python3 "$U" where scene)"
DOLL="$(python3 "$U" where paperdoll)"
PROP="$(python3 "$U" where prop)"
CHAR="$(python3 "$U" where character)"
```

- `status` and `where` are read-only. `status` reports the planned installation `target` and returns a nonzero code for missing roles. `ensure prop paperdoll` checks just those roles. Default `atlas.py new` runs `ensure` for all four. Use `--offline` to skip provisioning.
- Set `NB3` to a trusted local checkout to use it first. For each remaining role the helper searches the target, sibling skills, the shared user directory and common user skill directories for Claude Code, Gemini CLI, Cursor, OpenCode, Copilot and Codex. It accepts full bundles and individually installed roles. Use `where` to find the exact path and open the files directly.
- With a user installation, downloads go beside Atlas in a recognized user skills directory. A checkout, a project-local skill or a custom host defaults to `~/.agents/skills`. Set `PIXEL_CITY_SKILLS_DIR` to choose a different writable target for both `atlas.py new` and `nb3.py`. To limit discovery to one tree, use `python3 "$U" --skills-dir /path/to/skills status`.
- Missing tools come from a [pinned NB3 revision](https://github.com/cayden970207/nb3-pixel-craft/tree/532beffb69c577d1834813aa3d137dec07f5605c) via Git. The Codex skills directory can also use its native installer. The helper validates a staged copy, preserves existing customizations and supports nested roles when aliases are unavailable.
- Use the host's permission mechanism for restricted networking or writes. If offline, installation is forbidden or the install fails, explain the limitation and continue with `atlas.py new ./city --offline`. Report only the tools actually used. Queries, checks, rebuilds and playback need no installation.
- **Open each selected skill's `SKILL.md` and its task-specific references.** Apply its tools, assets, models or scene methods in the project. Reading help or copying a starter alone does not complete the artwork. Record each asset's purpose, source, license and rebuild commands. When local versions differ, follow their actual instructions, output and command help.

## 2. Choose tools by task

| Task | Skill and starting points | Integration checks |
| --- | --- | --- |
| Districts, street corners, interiors, bridges, banks and lighting | `nb3-pixel-scene-craft`. Read its scene and scale guides and inspect `kit/library/library.json`. Use `new_project` and `check_scene` for a separate scene workspace when useful. | Keep layers walkable. Preserve Atlas terrain, depth, interactions and clock. The importer accepts individual library assets. Full Blender scenes need separate adaptation. |
| Clothing, hats, occupations, sitting, holding cups and waving | `nb3-pixel-paperdoll-craft`. Use `paper_doll dress`, `act` and `fit`. Consult `actions.md` and `figures-and-objects.md`. | Share layers on the same body. Use foot anchor 58 for walking and hip anchor 45 for sitting. Align fingers to the cup handle and check overlaps with table edges and chair backs. |
| Individual characters, eight-direction pets, quadrupeds and custom motion | `nb3-pixel-character-craft`. Use `build_quad_mannequins`, `extract_nb3_strip` and `assemble_sheet`. Read `living-motion-guide.md`. | Use `iso8` / `studio_64` for people and `quad_iso8` / `quad_pet_64` for quadrupeds. Pass `--preset` and `--out-dir` for custom quadruped rigs. Use mannequins as guides. Verify finished sprites for direction, contact and stride. |
| Local products, street furniture, plants, small animals and loops | `nb3-pixel-prop-craft`. Use `prop_tool`, `starter_animal` and `check_sprite`, or `pet_walk` where available. | Ground static objects. Loops need shared anchors, correct timing and a clean seam. Inspect shapes, feet and jitter at 1× and 3×. |

Run tools through `"$PY" "$U" run TOOL ARGS…` or their documented entry points. Check existing interpreters first. A suitable setup might include Python 3.12, Pillow, NumPy and SciPy. Only some tasks need Blender or other dependencies. With host authorization, install missing requirements in a project virtual environment and point `PY` to it. Leave global Python unchanged. Write intermediates to the project. Use `-B` or `PYTHONDONTWRITEBYTECODE=1` to keep the installed skills clean.

Exclude sample game screenshots from asset sourcing. Automatic setup installs only the local NB3 skill bundle. It does not buy services, upload assets, read keys or request paid image generation. For separately authorized external or paid work, explain purpose, quantity and cost before proceeding and follow the subskill's sample review process.

## 3. Create, check and import

Run these local examples from the parent directory of a Studio project. Use fresh filenames and adapt the outfits, objects and actions to the city.

```sh
PY=python3
"$PY" -B -c "import PIL, numpy, scipy"
OUT="$PWD/art-source"
mkdir -p "$OUT"
W="$DOLL/samples/wardrobe"
"$PY" "$U" run paper_doll dress "$OUT" vendor "$W/face_calm.png" "$W/shoes_leather.png" "$W/bottom_trousers.png" "$W/top_sweater.png" "$W/hair_short.png"
"$PY" "$U" run paper_doll act "$OUT" hello "stand:1 wave:.5 stand:.3 wave:.5 stand:1.1" "$W/face_calm.png" "$W/shoes_leather.png" "$W/bottom_skirt.png" "$W/top_tee.png" "$W/hair_bob.png"
"$PY" "$U" run starter_animal cells "$PROP/samples/duck_sheet.png" "$OUT" duck --row 0 --width 200 --stand --fps 6
"$PY" "$U" run check_sprite --loop "$OUT/duck_0.png" "$OUT/duck_1.png" "$OUT/duck_2.png" "$OUT/duck_3.png" --foot
IMPORT="$SKILL/scripts/nb3_import.py"
"$PY" "$IMPORT" ./city doll vendor "$OUT/vendor.png"
"$PY" "$IMPORT" ./city loop hello "$OUT/hello.json"
"$PY" "$IMPORT" ./city loop duck "$OUT/duck.json"
"$PY" "$IMPORT" ./city prop blossom "$SCENE/kit/library/tree_pink.png"
```

The importer itself only requires Pillow. Target an existing Studio project. Each import stores original dimensions, anchors, palette, frame order and timing in `nb3-assets/NAME.json`. Supply attribution with `--credit "Source and license"`. Duplicate names stop the import. Use `--replace` only when updating the same asset. Retain source files and license notices. Credit user-supplied artwork according to its actual origin.

| Import mode | Input and handling |
| --- | --- |
| `prop` | Reads a matching JSON file, `props.json` or `library.json`. Supports `anchor` or `ax` and `ay`. Supply `--anchor X Y` when absent. Filename components `tree`, `bush` and `sapling` enable plant shadows and coloring. Use `--plant` for other vegetation. Library trees may trigger color-count or isolated-pixel warnings tuned for hand-drawn props. Inspect canopy, branches, transparency and shadow at 1× and 3× before reducing colors. |
| `loop` | Pass action JSON and keep numbered PNGs with the same prefix beside it. Supports `order` and either `ms` or `fps`. |
| `doll` | Uses a 512 × 448 `dress` sheet with five directions. The body rules control lift and mirroring. Use `act` for sitting and standalone actions. |
| `walk` and `pet` | Use a finished 512 × 512 sheet with eight frames per direction in S, SE, E, NE, N, NW, W, SW order. Set `--anchor X Y` at the paws for pets. For other dimensions, use the project's own rendering interface to preserve detail. |

The builder adds the NB3 API only after assets have been imported. Native actors retain a 12-frame gait. NB3 actors use a separate eight-frame sheet. Integrate assets through the existing pipeline for compact or non-Studio engines.

Place the imports in the corresponding `scene.js` callbacks. Replace example coordinates with local anchors and check visibility and pedestrian clearance.

```js
// In paintCity(sites), plant the tree on the ground.
NB3.prop("blossom",1540,2376,11)
// In animateCity(t,sites,actors), move the vendor, wave and animate the duck.
NB3.route("vendor","vendor-01",[[0,1572,2314,11],[11,1957,2314,11],
  [12,1957,2314,11],[23,1572,2314,11],[24,1572,2314,11]],t)
NB3.loop("hello",1783,2374,11,t)
NB3.loop("duck",1640+35*Math.sin(t),2348,11,t,Math.cos(t)<0)
```

For custom timing call `NB3.walk(id,a,b,z,directionIndex,stepFrame)`. The second argument of `route` is a unique follow key, stored as `nb3:KEY`. Nodes use `[seconds,a,b,z]`. For `loop`, set z to ground height for standing and seat height for sitting. Its optional final argument mirrors horizontally. Pass simulation seconds from the shared clock.

## 4. Verify the result

Run `python3 "$SKILL/scripts/atlas.py" build ./city` and follow [Studio checks](studio.md). Inspect `NB3.ids()` and `NB3.unused()`. The capture report's `nb3.unused` lists assets never called during this run. Try other times if necessary. Called assets can still be off-screen, so confirm each addition visually.

Retest pause, time jumps, turns, following, doorway occlusion and lighting changes. Compare the final composite with a 3× view. Check prop contact, native character scale and local timing. Playback and later builds of an already imported project require no NB3 installation, Pillow, network access or external asset paths.
