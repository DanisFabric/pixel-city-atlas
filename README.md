# Pixel City Atlas

[Skill instructions](SKILL.md) · [Build a district](references/studio.md)

A Codex skill for turning real places into **explorable isometric pixel cities**. Start with a street corner you know. Follow someone through a shop door, watch the crossing change, or ride the ferry as the lights come on.

![Luna Cinema at dusk, with a stepped tower, a lit marquee and people on the sidewalk](references/cinema-standard.png)

*Luna Cinema is a fictional example. Its [street plan](references/cinema-plan.json) and [scene code](references/cinema-example.js) are included.*

## Install in Codex

With Git installed, run this in a macOS or Linux terminal. If you already have a local copy, keep any edits before updating it.

```sh
SKILL="${CODEX_HOME:-$HOME/.codex}/skills/pixel-city-atlas"
git clone https://github.com/DanisFabric/pixel-city-atlas.git "$SKILL"
```

Restart Codex, open an empty project, and try a prompt like this.

> Use $pixel-city-atlas to recreate a walk from Shibuya Station’s Hachikō exit to the scramble crossing. Check the station map and recent photographs first. Show people waiting, crossing and meeting by the statue. Let me switch between daylight and neon at night. Deliver a local web page with English controls.

The skill grew out of work on Silicon Valley, Manhattan and Shibuya. It includes drawing code, a browser runtime, example scenes and visual references. The original three-city website is a separate project.

## Try the waterfront offline

In the same terminal, choose a new directory for the demo. This path uses only Python 3 and its standard library.

```sh
python3 "$SKILL/scripts/atlas.py" new ./my-pier --waterfront --offline
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

Open `my-pier/index.html` directly in a browser. Tap a passenger in the boarding line to follow them through the cabin, up the stairs and into a seat. Tap the hull to follow the ferry, or the water to make ripples. Choose **Exit** to release the camera.

![A ferry at Tidewick pier, showing the connection between deck, gangway and shore](references/pier-standard.png)

The fictional port of Tidewick has a 72-second round trip. Watch how the twin wakes bend on the return leg. At Clock Market, watch a rider brake, put a foot down and push off again. See the [motion guide](references/life.md) and [ferry guide](references/water.md) to adapt these actions to another city.

![A turning ferry leaves two curved trails of foam behind the stern](references/harbor-turn.png)

## Make it your own

- **Map the walk.** Use [maps and photographs](references/place.md) to place entrances, curbs and landmarks in `plan.json`. The [geography checks](references/kit.md) can flag reversed directions. Check the sources yourself for details like the shape of a roof.
- **Draw one recognizable corner.** Edit `scene.js` to set the [silhouette](references/landmarks.md), street activity and lighting. Compare [two phases of a crossing](references/shibuya.md) or follow [a passenger onto a boat](references/water.md).
- **Check the result.** Run `build` after editing, then `review`. For a finished city, use [the release and screenshot checks](references/studio.md). The release check deliberately rejects the unchanged starter scene.

```sh
python3 "$SKILL/scripts/atlas.py" build ./my-pier
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

## NB3 Pixel Craft

Thanks to [cayden970207 and the NB3 Pixel Craft contributors](https://github.com/cayden970207/nb3-pixel-craft) for the character, paper doll, prop and scene tools. See the [bundled NB3 license notices](assets/studio/NB3-LICENSES.txt).

By default, `atlas.py new` looks for the four NB3 skills. If any are missing, it attempts to install the [pinned upstream version](https://github.com/cayden970207/nb3-pixel-craft/tree/532beffb69c577d1834813aa3d137dec07f5605c) in the Codex skills directory. Use `--offline` to skip that step and keep the built-in art. For a read-only check, run `python3 "$SKILL/scripts/nb3.py" status`. [Custom artwork and imports](references/nb3.md) may need additional tools such as Pillow.
