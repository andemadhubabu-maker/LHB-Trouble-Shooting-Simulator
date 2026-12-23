# LHB Trouble-Shooting Simulator

An LHB trouble-shooting learning app for running staff: drills, checklists, notes and practice tools for enroute trouble-shooting of LHB coaches. Works on a phone, installs to the home screen and runs without a signal after the first visit. English, Telugu and Hindi.

Prepared by ANDE MADHU BABU, SR PTMR-RJY. For corrections, modifications and suggestions: andemadhubabu@gmail.com

**Learning aid only. The current printed JPO and your zonal instructions are always the authority.**

## Use it
Open the web address given to you on your phone, then add it to the home screen. A step-by-step guide in English, Telugu and Hindi is at `guide.html` (also inside the app: Aa, then User guide).

## What is in this repository
| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Makes it work offline and picks up updates |
| `manifest.json`, `icon-*.png` | Name and icons for installing on a phone |
| `pdf.min.js`, `pdf.worker.min.js` | PDF reader, loaded only when a PDF is opened |
| `guide.html` | User guide in English, Telugu and Hindi |
| `docs/` | Maintainer guide and an editable Word copy of the user guide |

## Updating
1. Replace `index.html` (and any other changed file) with the new version.
2. Open `sw.js` and change the version name, for example `lhb-v2.12` to `lhb-v2.13`. This is what makes phones fetch the update.
3. Commit. The site updates in 1 to 2 minutes. Phones switch to the new version the next time they open the app with internet.

See `docs/MAINTAINER_GUIDE.txt` for the release test list.

## Notes
- Progress, notes and photos are stored on each phone only (Aa, then Backup, saves a copy).
- This repository serves public web pages. Anyone with the address can read everything in it, including the JPO documents and training material that are part of the app.
