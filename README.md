# Pixel City Atlas

**Turn a real neighborhood into an isometric pixel city with Codex.** Follow a commuter, visit a shop or catch the ferry at dusk. You get editable source files and an `index.html` you can explore offline.

[Live demo](https://pixel-siliconvalley.vercel.app/) · [Install](#install) · [Prompts](#create-your-first-city) · [Offline demo](#run-the-offline-demo)

![Moviegoers step out under the illuminated Luna Cinema marquee as traffic passes at dusk](docs/luna-cinema.gif)

*Luna Cinema at dusk, a fictional scene included in the skill. [Still image](references/cinema-standard.png) · [Street plan](references/cinema-plan.json) · [Scene code](references/cinema-example.js)*

## Install

Choose one method. The browser engine and pixel art are included.

### Paste into Codex

```text
$skill-installer Install from GitHub
--repo DanisFabric/pixel-city-atlas
--path . --name pixel-city-atlas
```

### Or run in a terminal

Install for all Codex projects with `npx` (tested on Node.js 24). Omit `-y` to review the options.

```sh
npx skills add DanisFabric/pixel-city-atlas -a codex -g -y
```

<details>
<summary>Manual installation with Git on macOS or Linux</summary>

```sh
SKILL="${CODEX_HOME:-$HOME/.codex}/skills/pixel-city-atlas"
git clone https://github.com/DanisFabric/pixel-city-atlas.git "$SKILL"
```

</details>

Open an empty project in Codex. Start a new chat and type `$pixel-city-atlas`. If it doesn’t appear, restart Codex.

Building a city requires **Python 3**. New projects try to install any missing [NB3 art tools](#nb3-pixel-craft) by default. The [offline demo](#run-the-offline-demo) skips this step.

## Create your first city

The [original atlas](https://pixel-siliconvalley.vercel.app/) covers Silicon Valley, Manhattan and Shibuya. Start your own project with one of these walks or rides. The [skill](SKILL.md) guides Codex through checking maps, comparing photos and testing the route in a browser.

**Shibuya · Cross with the crowd**

```text
Use $pixel-city-atlas to recreate the
walk from Shibuya Station’s Hachikō
exit to Shibuya Scramble Crossing.
Check the station map and recent photos.
Let me follow two friends who meet at
the statue, wait for the signal and
cross under the neon signs.
```

**New York Harbor · Follow a passenger**

```text
Use $pixel-city-atlas to build a ferry
ride from The Battery in Manhattan to
Liberty Island. Verify the route and
pier layouts. Follow a passenger from
the queue to an upper-deck seat. Show
the wake bending as the ferry turns
and the torch glowing at dusk.
```

**Palo Alto · Stop for coffee**

```text
Use $pixel-city-atlas to recreate a
block of University Avenue near the
Stanford Theatre in Palo Alto. Match
the marquee and shops to street photos.
Follow a cyclist who locks their bike,
steps into a café and comes back with
a cup. Let the door swing shut.
```

## Run the offline demo

Explore **Tidewick**, a fictional port, using only Python 3 and the bundled art. Paste this into Codex after installation.

```text
Use $pixel-city-atlas to build the
Tidewick demo in ./my-pier with
--waterfront --offline. Skip NB3 setup,
run the review and open the local page.
```

<details>
<summary>Run the demo yourself on macOS or Linux</summary>

Start in a folder where `my-pier` doesn’t exist yet. This checks both default install locations.

```sh
SKILL="${CODEX_HOME:-$HOME/.codex}/skills/pixel-city-atlas"
if [ ! -f "$SKILL/SKILL.md" ]; then
  SKILL="$HOME/.agents/skills/pixel-city-atlas"
fi
python3 "$SKILL/scripts/atlas.py" new ./my-pier --waterfront --offline
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

Open `my-pier/index.html` directly in a browser. No server is needed.

</details>

| [West Pier](references/pier-standard.png) | [Clock Market](references/street-standard.png) |
| --- | --- |
| ![Passengers cross the gangway to a two-deck ferry at West Pier](docs/west-pier.png) | ![A dog walker passes the striped awning of Clock Market as a bus approaches](docs/clock-market.png) |
| Tap a passenger in line to follow them aboard. Tap the hull to ride the ferry. | Tap a walker to follow them past the clock tower. |

Watch a cyclist brake, put a foot down and push off again. Tap the water to make ripples. Look for [two curved wakes](references/harbor-turn.png) on the ferry’s 72-second round trip. Choose **Exit** to release the camera.

## Make it your own

![Six pixel characters wave, blink, walk, take a photo and turn around](docs/street-life.gif)

*Explore the [40 characters](references/people.png) or try the [wardrobe and animation examples](references/studio.md#people-and-timing).*

Edit `my-pier/plan.json` to move places and routes. Use `my-pier/scene.js` to draw buildings and animate street life. Ask Codex to rebuild and review, or run these commands in the terminal you used for the demo.

```sh
python3 "$SKILL/scripts/atlas.py" build ./my-pier
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

| What you want to change | Guides |
| --- | --- |
| Street layout and landmarks | [Maps and photographs](references/place.md) · [Geography checks](references/kit.md) · [Landmark details](references/landmarks.md) |
| People, traffic and boats | [Faces and movement](references/life.md#draw-a-person-who-can-turn) · [40 characters](references/people.png) · [Shibuya crossings](references/shibuya.md) · [Ferries and water](references/water.md) |
| More cities and sound | [City switching](references/cities.md) · [City soundtracks](references/music.md) |
| The finished project | [Build and release](references/studio.md) · [Visual review](references/review.md) |

## NB3 Pixel Craft

Thanks to [cayden970207 and the NB3 Pixel Craft contributors](https://github.com/cayden970207/nb3-pixel-craft) for the character, paper doll, prop and scene tools.

By default, `atlas.py new` checks for all four skills and attempts to install any missing ones from a [pinned revision](https://github.com/cayden970207/nb3-pixel-craft/tree/532beffb69c577d1834813aa3d137dec07f5605c). Use `--offline` to skip installation and keep the built-in art. Custom artwork may require extra tools such as Pillow.

[Custom artwork and imports](references/nb3.md) · [Bundled license notices](assets/studio/NB3-LICENSES.txt)
