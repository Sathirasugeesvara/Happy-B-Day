# A Little World Made Just For You

A responsive, animated React birthday surprise website built with Vite, Framer Motion, and Lucide icons.

## Install

```powershell
cd birthdaysite
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Configure the birthday

Open `src/config/birthdayConfig.js`:

- Set `birthdayDate` to `null` for preview/setup mode.
- Set a date in `YYYY-MM-DD` format, for example `"2027-02-14"`.
- Date-only values use midnight at `Asia/Colombo` (UTC+05:30).
- ISO values with an explicit offset are also supported, for example `"2027-02-14T00:00:00+05:30"`.
- Change `birthdayName` for the person's name.
- Change `birthdayMessage` for the celebration greeting.

When the date is future, the countdown appears. At or after the date, the birthday experience unlocks. The frontend lock is a presentation feature, not secure access control.

## Unlock login

When the countdown ends, the visitor sees an entry message, then a login form. After a successful login, tap the gift to trigger its opening burst and enter the birthday dashboard. Login state is kept in the current browser tab, so refreshing returns to the dashboard; logging out clears that state. The dashboard navbar links to sections and its logout button returns to the login form. The accepted name is set in `loginSettings.acceptedName` in `src/config/birthdayConfig.js`. Set the demo code in the ignored `.env.local` file using `VITE_BIRTHDAY_SECRET_CODE`; `.env.example` shows the variable name.

This is only a presentation gate: Vite variables prefixed with `VITE_` are included in browser code and can be inspected. Do not use a real or sensitive password here. Real authentication requires a server-side check.

## Customize the content

- Replace memory image paths and text in `src/config/memories.js`.
- The four memory illustrations live in `public/images/memory-images/`. Put custom photos there and set `src` to `${import.meta.env.BASE_URL}images/memory-images/my-photo.jpg` in the memory config.
- The intro, countdown, and celebration backgrounds are served as optimized WebP files from `public/images/bg-images/`. The celebration hero uses `dashboard-gift-scene.webp`, optimized from `Pastel Gift Box Dashboard Scene.png`.
- The original cherry-blossom background PNGs are kept in `src/assets/originals/`.
- Edit special cards in `src/config/moments.js`.
- Edit the envelope letter in `src/config/letterConfig.js`.

## Add background music

The birthday player uses `public/music/the_mountain-happy-birthday-576570.mp3`. Tap the round music button at the bottom-right of the celebration page to open the play/pause and volume controls. Music does not start automatically. To use another track, place it in `public/music/` and update the `src` in `MusicPlayer` in `src/App.jsx`.

## Production build

```powershell
npm run build
npm run preview
```

## Deploy to GitHub Pages

This birthday site is inside another local Git repository. Create a **separate GitHub repository for this folder** (for example, `birthdaysite`) and do not push the Desktop parent repository.

1. On GitHub, create a new repository named `birthdaysite`. A public repo works with GitHub Pages on the free plan.
2. In VS Code, open the `birthdaysite` folder itself, then open a terminal in that folder. Push only this project:

   ```powershell
   git add .
   git commit -m "Create birthday surprise site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/birthdaysite.git
   git push -u origin main
   ```

3. On the new repo's GitHub page, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
4. If you want the login form to work on the deployed site, open **Settings → Secrets and variables → Actions**, create a repository secret named `VITE_BIRTHDAY_SECRET_CODE`, and enter the demo code there. Do not upload `.env.local`; it is ignored by Git.
5. Open the **Actions** tab and watch **Deploy birthday site to GitHub Pages**. It also runs automatically on each push to `main`.
6. When deployment finishes, open `https://YOUR-USERNAME.github.io/birthdaysite/`.

The workflow sets Vite's base path from the repository name, so public images, favicon, and audio work under the `/birthdaysite/` URL path. The `VITE_` login code is still embedded in browser JavaScript and is not secure authentication; use only a demo code.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import it into Vercel.
3. Use the Vite preset; build command `npm run build`, output directory `dist`.
4. Deploy. Later pushes to the connected branch can deploy automatically.
