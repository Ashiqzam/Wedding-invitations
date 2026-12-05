# MD Ashiquzzaman & Deepa Monalisa — Royal 3D Wedding Invitation (22 January)

A 100% static, mobile-first, interactive 3D Muslim wedding invitation website built with **React**, **Tailwind CSS v4**, **Three.js (WebGL)**, **Framer Motion**, and **custom Pixar-style 3D couple illustrations** — ready to run on **GitHub Pages** or any **Internal / Local Server**.

---

## Project Structure (Key Files)

- **`public/data/guests.json`** — Individual Guest List & Pass Keys registry (name, family invite, seats, ceremonies, personal note).
- **`src/config/weddingConfig.js`** — General wedding details (couple names, parents' names, dates, venues, Google Maps links, love letter, WhatsApp number, Admin PIN).
- **`src/assets/characters/`** — All 6 standalone 3D Pixar-style couple characters bundled directly by Vite (zero dependency on any raw `Image/` folder).
- **`public/music/wedding-song.mp3`** *(optional)* — Drop any custom `.mp3` wedding song here; otherwise the built-in romantic instrumental synthesizer plays automatically.

---

## Managing Individual Guests & Pass Keys (`public/data/guests.json`)

Every guest & family gets their own unique `passKey`. When they enter it on Page 1, the site detects it automatically and welcomes them by their **individual name & family**, showing their exact reserved seats and invited ceremonies.

### Option A: Built-In Private Guest Key Manager Studio (Easiest)
1. Click **"Key Manager"** in the top-right corner of the locker page (or open `?admin=1`).
2. Enter your Groom Admin PIN (default: **`2201`**, editable in `src/config/weddingConfig.js`).
3. Add each guest's **Individual Name**, toggle **Invite With Family**, generate or type their **Pass Key** (e.g. `KARIM-22`), select their ceremonies (`holud`, `nikah`, `walima`), and save.
4. Click **"Copy Invite"** beside any guest to copy a ready-to-send WhatsApp invitation with their personal auto-fill link (`?key=KARIM-22`).
5. Click **"Download `guests.json`"** and replace **`public/data/guests.json`** (then push to GitHub or copy into your internal server's `data/guests.json`).

### Option B: Edit `public/data/guests.json` Directly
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

### Built-In Sample Keys
- **`MY-QUEEN`** / **`FOREVER-US`** — Deepa Monalisa's Secret Starlight Sanctuary gift
- **`ROYAL-01`** — Full VIP Family invitation (all 3 ceremonies + 4 seats)
- **`FRIEND-24`** — Friends & Squad invitation (all 3 ceremonies + 2 seats)
- **`FAMILY-22`** — Honored Family Elder invitation (all 3 ceremonies + 5 seats)
- **`GUEST-99`** — Grand Walima Reception only (2 seats)

> **Before sharing publicly:** Set `showDemoKeyHints: false` inside `src/config/weddingConfig.js` to hide the sample key drawer on the first page.

---

## How to Run on Your Internal / Local Server

Because this project compiles into 100% static HTML/CSS/JS files (no database or backend server required), you can run it internally in three ways:

### 1. Quick Internal LAN Server (PC + Phone on Same Wi-Fi)
```powershell
npm install          # only needed once on a new machine
npm run dev -- --host
```
- **On the same PC:** `http://localhost:5173/`
- **On your phone / LAN devices:** Open the **Network** URL shown in the terminal (e.g. `http://192.168.1.25:5173/`).

### 2. Production Mode via Node.js (Recommended for Internal Hosting)
```powershell
npm run build
npx vite preview --host 0.0.0.0 --port 8080
```
- Access from any computer or phone on your internal network at **`http://<YOUR-SERVER-IP>:8080/`**.
- Find your server's IP on Windows by running `ipconfig` (check `IPv4 Address`).

### 3. Existing Internal Web Server (IIS, XAMPP, Apache, or Nginx)
1. Run `npm run build` to generate the `dist/` folder.
2. Copy **all contents inside `dist/`** into your web server's folder:
   - **XAMPP / Apache:** `C:\xampp\htdocs\wedding\` (or `/var/www/html/wedding/`)
   - **Windows IIS:** `C:\inetpub\wwwroot\wedding\`
   - **Nginx:** Point `root` to the copied `dist` directory (e.g. `/var/www/wedding`).
3. Because `vite.config.js` uses `base: './'`, the site works automatically at both root (`http://192.168.1.10/`) and subpaths (`http://192.168.1.10/wedding/`).
4. **Live Guest Updates:** You can edit `data/guests.json` directly inside your deployed web folder — changes apply immediately on page reload without rebuilding!

### Windows LAN Firewall Checklist
- Ensure all devices are connected to the same Wi-Fi / internal network.
- If other devices cannot reach port `5173` or `8080`, allow inbound TCP traffic on that port in **Windows Defender Firewall**.

---

## Deploy Free to GitHub Pages

1. Repository: **https://github.com/Ashiqzam/Wedding-invitations**
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds and publishes live via `.github/workflows/deploy.yml` at:
   - `https://ashiqzam.github.io/Wedding-invitations/`
