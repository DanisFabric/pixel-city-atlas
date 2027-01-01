# Pixel City Atlas

**Turn a real neighborhood into an isometric pixel city.** Follow a commuter, visit a shop or catch the ferry at dusk. You get editable source files and an `index.html` you can explore offline.

Pixel City Atlas follows the [Agent Skills specification](https://agentskills.io/specification). Use it with an agent that can read files and run Python 3, or build the bundled demo from a terminal.

[One-shot examples](#one-shot-examples) · [Install](#install) · [Live demo](https://pixel-siliconvalley.vercel.app/) · [Prompts](#create-your-first-city) · [Offline demo](#run-the-offline-demo) · [MIT License](LICENSE)

## One-shot examples

**One prompt per agent, no follow-ups.** Two agents started in separate empty folders without the original city project or conversation history. Each checked and revised its own scene before delivery. The prompts below are condensed English translations.

### Stanford Theatre · Palo Alto, California

> Use Pixel City Atlas to make an explorable, offline pixel scene of the Stanford Theatre and a short stretch of University Avenue in Palo Alto.

[![A moviegoer steps out beneath the Stanford Theatre marquee. At dusk, the sign lights up over traffic on University Avenue.](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/palo-alto.gif)](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/palo-alto.png)

[**Download Palo Alto**](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/palo-alto.zip) · [Original opening screen](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/palo-alto.png)

Watch the right-hand doors slide open. Tap the moviegoer carrying popcorn to follow them down the sidewalk.

### Flatiron Building · Manhattan, New York

> Use Pixel City Atlas to make an explorable, offline pixel scene of the Flatiron Building’s north tip, where Fifth Avenue and Broadway meet at 23rd Street.

[![The Flatiron Building rises above a plaza with turquoise umbrellas. At night, a customer leaves the illuminated coffee shop as a yellow taxi passes.](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/flatiron.gif)](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/flatiron.png)

[**Download Flatiron**](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/flatiron.zip) · [Original opening screen](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/flatiron.png)

Choose **23rd Street** and look for the customer in a red cap. They step inside the glass storefront and return with a cup of coffee.

Each ZIP contains the agent’s **unchanged first delivery** and editable source. Unzip it and open `index.html` in a browser. The [showcase release](https://github.com/DanisFabric/pixel-city-atlas/releases/tag/showcase-v1) holds the animations, screenshots and example projects separately from the skill.

<details>
<summary>How the previews were made and what the agents inferred</summary>

Each GIF pairs two views recorded from the delivered page with the controls hidden. The opening screenshots show the original framing and controls. The downloads include the source references in `plan.json` and `CREDITS.txt`.

- **Palo Alto** draws on a [2008 downtown map](https://www.mavam.com/lance/Downtown_PA_Map.pdf#page=1) and [BWChicago’s photograph of the theater](https://commons.wikimedia.org/wiki/File:Stanford_Theatre,_Palo_Alto,_CA_\(2771061609\).jpg) ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)). The agent imagined the rooftops and shops across the street.
- **Flatiron** uses a [city plaza map](https://www.nyc.gov/assets/cecm/downloads/plaza-maps/mn-flatiron-plaza.pdf#page=1) and text descriptions from a [landmarks presentation](https://www.nyc.gov/assets/lpc/downloads/pdf/presentation-materials/20240521/175-Fifth-Avenue.pdf#page=7). The agent could not view the PDF photos directly. It compressed the building’s repeated floors and invented the coffee shop.

</details>

## Install

Use the [Skills CLI](https://github.com/vercel-labs/skills) and select your agent. The CLI finds [the skill](skills/pixel-city-atlas/SKILL.md) in `skills/pixel-city-atlas/`. Omit `-g` for a project installation.

```sh
npx skills add DanisFabric/pixel-city-atlas -g
```

To target a specific agent, append `-a` and its ID. For example, `-a claude-code` selects Claude Code. The same package serves all five targets below.

| Agent | CLI ID |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude-code` |
| [Codex](https://developers.openai.com/codex/skills/) | `codex` |
| [Cursor](https://cursor.com/docs/context/skills) | `cursor` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `gemini-cli` |
| [OpenCode](https://opencode.ai/docs/skills/) | `opencode` |

Start a session in an empty project and ask for **Pixel City Atlas** by name. Claude Code also accepts `/pixel-city-atlas` and Codex accepts `$pixel-city-atlas`. The examples below use plain language.

<details>
<summary>Other agents and manual installation</summary>

[Download the repository ZIP](https://github.com/DanisFabric/pixel-city-atlas/archive/refs/heads/main.zip) and extract it, or make a shallow clone to skip historical showcase files.

```sh
git clone --depth 1 https://github.com/DanisFabric/pixel-city-atlas.git
```

Copy the entire [`skills/pixel-city-atlas/`](skills/pixel-city-atlas/) folder from the repository into your agent’s skills directory. The installed file should be at `<skills-directory>/pixel-city-atlas/SKILL.md`. Keep `agents/`, `scripts/`, `assets/`, `references/` and `LICENSE` beside it.

You can also point an agent directly at [SKILL.md](skills/pixel-city-atlas/SKILL.md) in the checkout or run the [offline demo](#run-the-offline-demo) from a terminal.

</details>

<details>
<summary>Codex skill installer</summary>

```text
$skill-installer Install from GitHub
--repo DanisFabric/pixel-city-atlas
--path skills/pixel-city-atlas
```

</details>

The [offline demo](#run-the-offline-demo) uses only Python 3 and the bundled art. For custom artwork, new projects check for [NB3 art tools](#nb3-pixel-craft) and install missing ones by default. That step normally uses Git. Some art tools need extra Python packages.

## Create your first city

The [original atlas](https://pixel-siliconvalley.vercel.app/) covers Silicon Valley, Manhattan and Shibuya. Start your own project with one of these walks or rides. The [skill](skills/pixel-city-atlas/SKILL.md) guides your agent through checking maps, comparing photos and testing the route in a browser.

**Shibuya · Cross with the crowd**

```text
Use the pixel-city-atlas skill to
recreate the walk from Shibuya
Station’s Hachikō exit to Shibuya
Scramble Crossing.
Check the station map and recent photos.
Let me follow two friends who meet at
the statue, wait for the signal and
cross under the neon signs.
```

**New York Harbor · Follow a passenger**

```text
Use the pixel-city-atlas skill to
build a ferry ride from The Battery
in Manhattan to Liberty Island.
Verify the route and pier layouts.
Follow a passenger from the queue to
an upper-deck seat. Show the wake
bending as the ferry turns and the
torch glowing at dusk.
```

**Palo Alto · Stop for coffee**

```text
Use the pixel-city-atlas skill to
recreate a block of University Avenue
near the Stanford Theatre in Palo Alto.
Match the marquee and shops to photos.
Follow a cyclist who locks their bike,
steps into a café and comes back with
a cup. Let the door swing shut.
```

## Run the offline demo

Explore **Tidewick**, a fictional port. After installation, send this to your agent.

```text
Use the pixel-city-atlas skill to
build the Tidewick demo in ./my-pier
with --waterfront --offline.
Skip NB3 setup, run the review and
open the local page.
```

<details>
<summary>Run the demo yourself from a terminal</summary>

Run these commands from the repository root. For an installed copy, set `SKILL` to the directory containing `SKILL.md` instead. A shared user installation typically lives at `$HOME/.agents/skills/pixel-city-atlas`. Choose a new or empty `my-pier` directory.

**macOS and Linux**

```sh
SKILL="$PWD/skills/pixel-city-atlas"
python3 "$SKILL/scripts/atlas.py" new ./my-pier --waterfront --offline
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

**Windows PowerShell**

```powershell
$SKILL = (Resolve-Path ./skills/pixel-city-atlas).Path
py -3 "$SKILL/scripts/atlas.py" new ./my-pier --waterfront --offline
py -3 "$SKILL/scripts/atlas.py" review ./my-pier
```

Open `my-pier/index.html` directly in a browser. No server is needed.

</details>

| [West Pier](skills/pixel-city-atlas/references/pier-standard.png) | [Clock Market](skills/pixel-city-atlas/references/street-standard.png) |
| --- | --- |
| ![Passengers cross the gangway to a two-deck ferry at West Pier](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/west-pier.png) | ![A dog walker passes the striped awning of Clock Market as a bus approaches](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/clock-market.png) |
| Tap a passenger in line to follow them aboard. Tap the hull to ride the ferry. | Tap a walker to follow them past the clock tower. |

Watch a cyclist brake, put a foot down and push off again. Tap the water to make ripples. Look for [two curved wakes](skills/pixel-city-atlas/references/harbor-turn.png) on the ferry’s 72-second round trip. Choose **Exit** to release the camera.

### Luna Cinema

![Moviegoers step out under the illuminated Luna Cinema marquee as traffic passes at dusk](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/luna-cinema.gif)

*Luna Cinema at dusk, a fictional scene included in the skill. [Still image](skills/pixel-city-atlas/references/cinema-standard.png) · [Street plan](skills/pixel-city-atlas/references/cinema-plan.json) · [Scene code](skills/pixel-city-atlas/references/cinema-example.js)*

## Make it your own

![Six pixel characters wave, blink, walk, take a photo and turn around](https://github.com/DanisFabric/pixel-city-atlas/releases/download/showcase-v1/street-life.gif)

*Explore the [40 characters](skills/pixel-city-atlas/references/people.png) or try the [wardrobe and animation examples](skills/pixel-city-atlas/references/studio.md#people-and-timing).*

Edit `my-pier/plan.json` to move places and routes. Use `my-pier/scene.js` to draw buildings and animate street life. Ask your agent to rebuild and review, or use the same terminal as above. In PowerShell, replace `python3` with `py -3`.

```sh
python3 "$SKILL/scripts/atlas.py" build ./my-pier
python3 "$SKILL/scripts/atlas.py" review ./my-pier
```

| What you want to change | Guides |
| --- | --- |
| Street layout and landmarks | [Maps and photographs](skills/pixel-city-atlas/references/place.md) · [Geography checks](skills/pixel-city-atlas/references/kit.md) · [Landmark details](skills/pixel-city-atlas/references/landmarks.md) |
| Regional architecture | [Design from local evidence](skills/pixel-city-atlas/references/frontage.md) · [Inspect ordinary streets](skills/pixel-city-atlas/references/review.md#inspect-the-entry-and-the-streets-between-stops) |
| Everyday interactions | [Plan physical contact](skills/pixel-city-atlas/references/life.md#anchor-an-everyday-action) · [Capture an action in stages](skills/pixel-city-atlas/references/review.md#check-an-action-at-its-contact-point) |
| People, traffic and boats | [Faces and movement](skills/pixel-city-atlas/references/life.md#draw-a-person-who-can-turn) · [Vehicles](skills/pixel-city-atlas/references/vehicles.md) · [40 characters](skills/pixel-city-atlas/references/people.png) · [Shibuya crossings](skills/pixel-city-atlas/references/shibuya.md) · [Ferries and water](skills/pixel-city-atlas/references/water.md) |
| More cities and sound | [City switching](skills/pixel-city-atlas/references/cities.md) · [City soundtracks](skills/pixel-city-atlas/references/music.md) |
| The finished project | [Build and release](skills/pixel-city-atlas/references/studio.md) · [Visual review](skills/pixel-city-atlas/references/review.md) |

## NB3 Pixel Craft

Thanks to [cayden970207 and the NB3 Pixel Craft contributors](https://github.com/cayden970207/nb3-pixel-craft) for the character, paper doll, prop and scene tools.

By default, `atlas.py new` checks for all four skills and attempts to install any missing ones from a [pinned revision](https://github.com/cayden970207/nb3-pixel-craft/tree/532beffb69c577d1834813aa3d137dec07f5605c). Use `--offline` to skip installation and keep the built-in art. See [NB3 setup](skills/pixel-city-atlas/references/nb3.md) to reuse an existing checkout or choose where to install it. Custom artwork may require extra tools such as Pillow.

## License

Pixel City Atlas is available under the [MIT License](LICENSE). Copyright © 2026–2027 DanisFabric.

Bundled NB3 Pixel Craft materials retain their original terms. See the [NB3 license notices](skills/pixel-city-atlas/assets/studio/NB3-LICENSES.txt) for details and exceptions.
