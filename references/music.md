# City themes and playback

Use this guide for musical city tours, extensions to an atlas with music or requests for a dedicated soundtrack. Inspect the existing library, volume controls, city switch and delivery formats. Respect the user's music tools and supplied materials. For new instrumental music, use Sound by default when available. The templates include neither tracks nor a player.

## Give each city a distinct sound

Describe what people do in the opening view, their pace and which local sounds should remain audible. Choose a musical vocabulary suited to the place and period. Vary accents, bass movement, lead timbre and silence. Cities can share a pixel-game texture while having distinct original themes. Avoid stereotypes based on nationality.

| Previous example | Musical choices inspired by the scene | Sounds to leave audible |
| --- | --- | --- |
| Silicon Valley · Bay Circuit | Sunny cycling and technology campuses. California electronic funk at 120 BPM with glassy FM stabs, springy synth bass and space for arpeggios in the break. | Bicycle bells, birds and trains |
| Manhattan · Midtown Blue | Walking through New York. Jazz and East Coast boom bap at 100 BPM with a slight swing. Piano leaves space for muted brass and a bright high response in the bridge. | Subway, intersection traffic and harbor horns |
| Shibuya · Hachi Beat | A spring rush-hour crossing. Japanese city pop at 125 BPM with offbeat guitar, agile electric bass and short arcade square-wave leads. | Platform chimes, crossing signals and nearby footsteps |

Choose a fresh scene and arrangement for the next city. Describe tempo, sections, timbre, dynamics and the return point to the music tool. A prompt might ask for a walking groove from beat one, a middle section where bass takes the lead, a short answer in the reprise and a final bar that keeps time into the opening. Keep announcements and street sounds in the scene so they respond to events. Use original melodies and document provenance and any permissions for supplied music.

## Listen to the seam, then the mix

1. For a steady tempo, plan with `seconds = bars × beats per bar × 60 / BPM` using the same beat unit throughout. The example library chose 96 seconds per track, allowing 48, 40 and 50 bars respectively in 4/4. Choose a new phrase boundary for other tempos or lengths. Listen for the actual downbeat and ending.
2. Preserve originals. Trim, adjust loudness or apply very short fades on copies. Listen from tail into head for missing beats, clicks, doubled kicks and silence. Overlap sustained textures if useful and skip the already mixed opening at the loop point. Align rhythmic tracks to the beat. Store loop settings with each track independently of list position.
3. Check both masters and decoded distribution files. This project used 48 kHz stereo WAV and MP3, measuring about −19 LUFS across its three themes to suit the host mix. Match the host by measurement and listening. Solo the music, then layer a busy junction, a quiet park and a sudden bell. Keep peak headroom and check level changes during crossfades.
4. With Python 3, FFmpeg and FFprobe available, check local tracks using the [bundled script](../scripts/check_music.py). Run from the project containing `Audio/`, adjust filenames and set `$SKILL` to the skill root.

```sh
python3 "$SKILL/scripts/check_music.py" --seconds 96 --seams ./listen-seams Audio/Hachi-Beat.wav Audio/Hachi-Beat.mp3
```

Omit `--seconds 96` when exact length is unimportant. The script measures decoded duration, sample rate, channels, integrated loudness and true peak. `--seams` creates a new directory of WAV previews joining up to five seconds from each side of the loop. Without that option it is read-only. It decodes one file at a time into memory and suits short loops. For encoder padding or nonzero loop points, check the player's actual boundaries as well. Judge musical fit by listening.

## Select a theme on arrival

These choices describe the original atlas. Honor the host's playback and mute conventions in other projects.

- **Register tracks by city ID.** Store title and style with the city and propagate its ID to the track manifest during build. Use the same selection logic on first visit, deep link, city switch, history navigation and reload. Resolve the destination first. Select music after its scene commits to prevent the home theme leaking into a deep link.
- **Separate mute from track choice.** List the local theme first with city artwork and keep the shared library accessible. A manual choice lasts for that visit. Changing stops or lighting preserves progress. Restore the city theme on return. Preserve explicit mute across cities and reloads when storage permits. Ignore legacy saved track names that override the default. With music gain at zero, ambient sounds should remain available.
- **Handle browser restrictions.** Try playback when the scene is visible and unmuted. If the audio context is suspended, show a play button and resume directly during the first eligible click or keypress. Let volume, track and mute controls handle their own events to avoid duplicate triggers. Number pending starts so a late resume cannot undo a newer mute. Keep rendering responsive.
- **Decode on demand.** Fetch only needed tracks on the site. Embed compressed audio for offline builds. Crossfade once the next track is ready. Give track requests their own sequence, separate from scene switches. Only the latest selection may update the player on download, decode or failure. Clean up fading nodes, bound the decoded cache and keep compressed data for offline recovery. Preserve street sounds and manual selection on music errors.
- **Test the two buses separately.** Apply location, direction and distance only to relevant city sounds. Fade or restore on pause, map view, background and return according to host conventions. Match the play button, title, highlighted row and gain reading to audible output. Test the longest title on a narrow screen. A compact two-column landscape list can preserve touch targets and accessible names.

## Test the delivered entry points

| Action | Observe |
| --- | --- |
| Open B directly in a fresh window and repeat in a browser requiring interaction | The first request, audible source and selected row all belong to B. Check context state and a nonzero signal on the music bus. |
| Choose a shared track in A → B → back to A → reload | Both cities restore their own theme on arrival. Switching stops inside A keeps playback continuous. |
| Delay B, switch A → B → C, then let B finish | C continues alone. A later visit to B can still start playback. |
| Mute, switch, tap the map, reload and unmute | Silence persists until explicit recovery. The destination theme then plays. Test street sounds and music separately too. |
| Tour both the hosted site and disconnected standalone build | Check every track by ear and meter. Verify no external offline audio requests and successful replay after cache eviction. |

In the original Pixel Atlas project, inspect `theme` in `cities.js`, encoding and duration in `tools/music.js`, selection in `controls.js`, mixing in `soundscape.js` and browser checks in `tests/tracks.js`. After changing the library, rebuild the audio assets, site and standalone page together. Distribute only playable assets with the app. Keep work files, continuations and seam previews in the workspace.
