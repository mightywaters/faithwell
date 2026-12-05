# FaithWell

A feelings wheel with faith-filled next steps and Scripture. *Name it. Face it. Move on.*

Live at: https://mightywaters.github.io/faithwell/
Share page (shows how to add it to a home screen): https://mightywaters.github.io/faithwell/install.html

## What it does
- Four-ring wheel: core feeling, feeling, shade, and a faith-based next step.
- Every next step shows its Bible verses in full, inside the app (Berean Standard Bible).
- Users can edit the words on the wheel (tap **Edit words**, or press and hold a word). When a word is replaced, its meaning fills in from the built-in dictionary.
- Check-ins, tally, reminders, backup and PIN lock all stay on the user's own device.

## Files
| File | What it is |
|---|---|
| `index.html` | The app |
| `install.html` | Share page with add-to-home-screen steps |
| `manifest.webmanifest` | Home-screen name, colors and icons |
| `sw.js` | Offline support |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App icons |
| `og-image.jpg` | Picture shown when the link is shared |
| `inter-tight-400.woff2` … `inter-tight-800.woff2` | The app's typeface (Inter Tight, SIL Open Font License) |
| `dict/` | Dictionary, one file per letter, plus the WordNet license |

## Updating
After uploading changed files, open `sw.js` and change `faithwell-v1` to `faithwell-v2` (and so on), so phones pick up the new version.

## Credits
- Dictionary meanings: WordNet 3.1, Princeton University (license in `dict/LICENSE.txt`).
- Scripture quotations: Berean Standard Bible (BSB), public domain (CC0).
- Typeface: Inter Tight (SIL Open Font License).
- Visit counts: GoatCounter.
