# MD Ashiquzzaman & Deepa Monalisa — Royal 3D Wedding Invitation (22 January)

A 100% static, mobile-first, interactive 3D Muslim wedding invitation website built with **React**, **Tailwind CSS v4**, **Three.js (WebGL)**, **Framer Motion**, and **custom Pixar-style 3D couple illustrations** — ready to host free on **GitHub Pages**.

---

## Backend Guest Pass Key File (`public/data/guests.json`)

Every guest & family has their own individual pass key stored cleanly in **`public/data/guests.json`**. When a guest enters their pass key on Page 1, the system detects it automatically and welcomes them by their **individual name & family** (along with their reserved seats and invited ceremonies!).

### Two Easy Ways to Add Individual Guests & Pass Keys:

1. **Using the Built-In Guest Pass Key Manager Studio (Easiest — works on phone or laptop!)**
   - Click the **"Key Manager"** button in the top-right corner of the locker page (or open `?admin=1`).
   - Enter your Groom Admin PIN (default: **`2201`**, editable in `src/config/weddingConfig.js`).
   - Add each guest's **Individual Name**, toggle **Invite With Family**, auto-generate or type their **Pass Key** (e.g. `TARIQ-22`), select their ceremonies (`Mehendi & Holud`, `Nikah 22 Jan`, `Walima`), and tap **Add Guest & Activate Key**.
   - Tap **"Copy Invite"** beside any guest to copy a ready-to-send WhatsApp invitation containing their personal auto-fill link (`https://your-site/?key=TARIQ-22`)!
   - When you finish adding guests, tap **"Download `guests.json`"** and replace **`public/data/guests.json`** in your GitHub repository so every guest worldwide can log in permanently.

2. **Editing `public/data/guests.json` Directly**
   Open `public/data/guests.json` (even directly on GitHub.com!) and add entries like:
   ```json
   {
     "passKey": "KARIM-22",
     "guestName": "Mr. Abdul Karim",
     "withFamily": true,
     "familyLabel": "& Beloved Family",
     "badge": "Honored Family Elder",
     "seats": 4,
     "invitedEvents": ["holud", "nikah", "walima"],
     "personalNote": "Assalamu Alaikum! We warmly invite you and your beloved family to bless our Nikah on 22 January.",
     "isBrideVIP": false
   }
   ```

### Built-In Keys Included Out of the Box
- **`MY-QUEEN`** / **`FOREVER-US`** — Deepa Monalisa's Secret Starlight Sanctuary gift!
- **`ROYAL-01`** — Full VIP Family invitation (all 3 ceremonies + 4 seats)
- **`FRIEND-24`** — Friends & Squad invitation (all 3 ceremonies + 2 seats)
- **`FAMILY-22`** — Honored Family Elder invitation (all 3 ceremonies + 5 seats)
- **`GUEST-99`** — Grand Walima Reception only (2 seats)

> **Tip before sharing publicly:** Set `showDemoKeyHints: false` inside `src/config/weddingConfig.js` to hide the sample key hint drawer on the first page.

---

## Customize Wedding Details & Music

- **Edit venues, timings, parents' names, WhatsApp number, or love letter** in `src/config/weddingConfig.js`.
- **Custom Wedding Music:** Drop any `.mp3` audio file at `public/music/wedding-song.mp3` — the audio engine automatically plays your custom song, or uses the built-in romantic instrumental synthesizer if no file is placed there.

---

## Deploy Free to GitHub Pages

1. Push this project to a GitHub repository (`main` branch).
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` (including updates to `public/data/guests.json`) automatically deploys live via `.github/workflows/deploy.yml`!
