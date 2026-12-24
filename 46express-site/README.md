# 46 Express website

Static website for 46 Express (luxury sleeper coach, Mymensingh - Chittagong - Cox's Bazar).
Plain HTML, CSS and a little JavaScript. No build step, no framework, no server.
Bangla is the default language, with an EN switch in the header.

## Folder

```
index.html          the page (Bangla and English text sit side by side)
css/style.css       all styling, colours are at the top (:root)
js/main.js          language switch, city picker, road animation
assets/img/         logo, bus photos, favicon, share image
assets/fonts/       Anek Bangla and Hind Siliguri (SIL Open Font License)
404.html            not-found page
```

## Preview on your computer

```
cd 46express-site
python3 -m http.server 8000
```
Open http://localhost:8000

## Push to GitHub and publish (GitHub Pages)

1. Create an empty repository on github.com (for example `46express-site`). Do not add a README there.
2. In this folder run:

```
git init
git add .
git commit -m "46 Express website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/46express-site.git
git push -u origin main
```

3. On GitHub open the repository, then Settings, Pages. Under "Build and deployment" choose
   Source: "Deploy from a branch", Branch: `main`, folder: `/ (root)`. Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/46express-site/`.

To use your own domain (for example www.46expressbd.com) add it in Settings, Pages, Custom domain,
and set the DNS records GitHub shows you.

## Things to change after you publish

- **Share image (WhatsApp / Facebook preview):** in `index.html`, change
  `<meta property="og:image" content="assets/img/og.jpg">` to the full address,
  for example `https://YOUR-USERNAME.github.io/46express-site/assets/img/og.jpg`.
- **Booking link:** the "Book ticket" buttons open `https://www.46expressbd.com`.
  Search for that address in `index.html` and replace it if your booking system is somewhere else.
- **Phone numbers:** search for the number in `index.html` and change both the visible text and the `tel:` link
  (Bangladesh format is `+880` followed by the number without the first 0).
- **Photos:** replace the files in `assets/img/` with new ones using the same names.
- **Footer credit:** the last line in `index.html`, class `foot__credit`.

## What is on the site

Everything comes from the 46 Express poster: route, hotline, three booking counters,
complaint and advice numbers, online booking address and the tagline.
No fares, timings or facilities are listed because they were not provided. Add them when you have them.
