# Faris Shaukath · Video editor portfolio

A one-page animated portfolio. It's plain HTML, CSS and JavaScript with no build step, so any static host can serve it as it is: Vercel, GitHub Pages, Netlify or Cloudflare Pages.

## What's in the folder

```
index.html              The page
404.html                Shown for wrong addresses
css/style.css           All styles, in page order
js/main.js              Content (clients, reels, skills), animations, video player, contact form
js/vendor/lenis.min.js  Smooth scrolling library (MIT licence, see LENIS-LICENSE.txt)
assets/images/          Portrait, About photo, Fikiria logo, 3D objects, software logos
assets/videos/          Full reels (played with sound when tapped)
assets/videos/previews/ 6-second muted loops shown on the page
assets/videos/posters/  Cover frame for each reel
favicon.png             Browser tab icon
apple-touch-icon.png    Icon when saved to an iPhone home screen
og-image.jpg            Preview image when the link is shared
vercel.json             Caching settings for Vercel
robots.txt, .nojekyll   Search engines and GitHub Pages settings
```

The whole folder is about 80 MB across 86 files.

## 1. Put it on GitHub

1. Sign in at github.com and click **New repository**. Name it, for example, `faris-portfolio`, and click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Open the unzipped `faris-portfolio` folder, select **everything inside it** (not the folder itself) and drag it into the browser window.
   - GitHub's browser upload takes up to 100 files at a time. This project has 86, so one upload should do it.
   - Your operating system may hide `.nojekyll` and `.gitignore`. They are optional, so it's fine if they don't upload.
4. Click **Commit changes**.

### Optional: free hosting on GitHub Pages
In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/faris-portfolio/`.

## 2. Put it on Vercel

1. Sign in at vercel.com with your GitHub account.
2. Click **Add New → Project**, find `faris-portfolio` and click **Import**.
3. Leave **Framework Preset** as **Other**, with no build command, and click **Deploy**.
4. You get an address like `faris-portfolio.vercel.app`. Every change you commit to GitHub redeploys automatically.

From a computer with Node.js installed, you can also run `npx vercel` inside the folder.

**Two things to know about Vercel's free (Hobby) plan:**
- It allows up to 100 MB of static files per deployment. This site is about 80 MB, so there's room for a few more reels. For many more, host the videos on a video service, or use Netlify or Cloudflare Pages.
- Vercel describes Hobby as being for personal, non-commercial use. A portfolio you use to win paid clients may count as commercial, so check their terms. GitHub Pages, Netlify and Cloudflare Pages are free alternatives.

## 3. Use your own domain (optional)
Buy a domain, for example `farisshaukath.in`, from any registrar. Then add it under **Vercel → Project → Settings → Domains** (or **GitHub → Settings → Pages → Custom domain**) and follow the DNS steps shown there.

## 4. Before you share the link

- [ ] **Testimonials:** the three quotes are placeholders. In `js/main.js`, find `const QUOTES` and replace each quote, name and role with real words from your clients. Then set `SHOW_PLACEHOLDER_TAGS` to `false` to remove the "Placeholder" tags and the note.
- [ ] **Contact form:** see section 5.
- [ ] **Share preview:** once you know your address, open `index.html` and change both `og-image.jpg` values to the full address, for example `https://farisshaukath.in/og-image.jpg`. WhatsApp, LinkedIn and others need the full address to show the preview.
- [ ] **Permission:** make sure every client is happy to have their reels and name on your site.
- [ ] **Phone test:** open the live site on Android Chrome and iPhone Safari, scroll through and play a few reels.

## 5. Connect the contact form

Out of the box, the form tells visitors to email you directly. To receive messages in your inbox, use one of these free services:

**Option A: Web3Forms** (no account needed)
1. Go to web3forms.com, enter `farishaueng123@gmail.com` and get your **access key** by email.
2. In `js/main.js`, find `const WEB3FORMS_KEY = '';` and paste the key between the quotes.

**Option B: Formspree**
1. Create a free form at formspree.io. It gives you a URL like `https://formspree.io/f/abcdwxyz`.
2. In `js/main.js`, find `const FORM_ENDPOINT = '';` and paste the URL between the quotes.

Commit the change, then send yourself a test message from the live site.

## 6. Editing content

Everything you'd normally change is at the top of `js/main.js`:

| What | Where in `js/main.js` |
|---|---|
| Specialisations (list and moving strip) | `const SPECS` |
| Software cards | `const SOFTWARE` |
| Soft skills | `const SOFTSKILLS` |
| Client projects (name, Instagram, description, tags, reels) | `const CLIENTS` |
| Extra reels in the moving gallery | `const EXTRA` |
| Testimonials | `const QUOTES` |

Text such as the headline, tagline, About paragraph, Fikiria Innovations card, email and links lives in `index.html`.

### Adding a new reel
Each reel needs three files with the same name, for example `newclient-1`:
- `assets/videos/newclient-1.mp4`: the full reel, ideally 720×1280 and under 8 MB
- `assets/videos/previews/newclient-1.mp4`: a muted 6-second clip, about 432×768
- `assets/videos/posters/newclient-1.jpg`: a cover frame, about 432×768

Then add `['newclient-1', '0:45']` (name and length) to a client's `vids` list or to `EXTRA`. If you have ffmpeg, these commands make all three files from one source video:

```
ffmpeg -i source.mp4 -vf "scale=720:1280,fps=30" -c:v libx264 -preset veryfast -crf 27 -c:a aac -b:a 96k -movflags +faststart assets/videos/newclient-1.mp4
ffmpeg -ss 2 -t 6 -i source.mp4 -an -vf "scale=432:768" -c:v libx264 -preset veryfast -crf 30 -movflags +faststart assets/videos/previews/newclient-1.mp4
ffmpeg -ss 2 -i source.mp4 -frames:v 1 -vf "scale=432:768" assets/videos/posters/newclient-1.jpg
```

## Preview on your computer
Double-clicking `index.html` mostly works. For an exact preview, run a small local server inside the folder, for example `npx serve` or `python -m http.server`, and open the address it prints.
