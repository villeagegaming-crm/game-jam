# State of Play Game Jam tracker

A static, no-backend progress tracker that walks students through the
*MakeCode Arcade Starter Guide* while they build their game at
[arcade.makecode.com](https://arcade.makecode.com/).

Students open the URL, type their team name and check off each step.
Progress, notes and the turn-in form are saved in that browser with
`localStorage`, so nothing is sent anywhere.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page layout |
| `styles.css` | Styling |
| `app.js` | All guide content (rules, steps, starter games, Python code, schedule) and the tracker logic |
| `rubric.js` | The judging rubric, shared by the student page and the judges' sheet |
| `judges.html` | Judges' scoring sheet: score each team 1 to 5 per criterion, see a ranking, print or save as PDF |
| `images/` | "Check your work" block screenshots from the guide |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Put it on GitHub Pages

1. Create a new **public** repository on GitHub, for example `game-jam`.
2. Upload every file in this folder to the root of the repo
   (on github.com: **Add file → Upload files**, drag the files and the `images` folder in, then **Commit changes**).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   pick the `main` branch and the `/ (root)` folder, then **Save**.
5. After a minute the site is live at
   `https://<your-github-username>.github.io/<repo-name>/`.
   Share that URL with students (a QR code on the projector works well).

## Changing things for your event

* **Times:** edit `SCHEDULE` near the top of `app.js` (24-hour `HH:MM`, students' local time).
  The countdown in the header uses 11:00, 3:45 PM, 4:00 PM, 4:15 PM and 5:00 PM; update those in `tick()` if your day differs.
* **Rubric:** edit `RUBRIC` in `rubric.js`. Both pages update. `x` is a criterion's weight.
* **Steps and wording:** edit `STEPS`, `GAMES`, `TURNIN` and `FIXES` in `app.js`.
  In step text, `{Sprites}` renders a colored menu chip, `` `block name` `` renders a block label,
  and `[text](url)` renders a link.
* **Starting fresh between events:** progress is stored under the key `sop-jam-tracker-v1`.
  Change `KEY` in `app.js` to give everyone a clean slate, or students can use **Reset my progress** at the bottom.

## Test locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.
