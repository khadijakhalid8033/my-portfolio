# Khadija Khalid — Portfolio

A 5-page portfolio site (Home, About, Resume, Gallery, Contact) in a
"Copper & Grain" brown palette — espresso/coffee grounds with a warm
copper accent, Fraunces for headings and IBM Plex Mono for labels.

## Files

```
index.html       Home page
about.html        About page (bio, stats, languages)
resume.html       Education, experience timeline, projects, skills, certificates
gallery.html      Competition/event photo gallery + work videos
contact.html      Contact page
styles.css        Shared design system (colors, type, nav, footer, home)
side.css          About-page-only styles
resume.css        Resume-page-only styles
gallery.css       Gallery-page-only styles
contact.css       Contact-page-only styles
script.js         Theme toggle, mobile nav, typing effect, particles,
                   certificates, gallery, and video rendering
certificates/     Your certificate images & PDFs go here
gallery/          Your competition/event photos go here
media/            Your videos go here (About page clip + Gallery videos)
```

## Before you upload this anywhere

1. **Your photo** — add `image.png` to the project root (Home, About, Resume).
2. **Your work video (About page)** — add `media/me.mp4`, or delete the
   `<div class="video-wrap">…</div>` block in `about.html` if you don't
   have one yet.
3. **Your certificates** — drop images/PDFs into `certificates/`, then
   open `script.js` and edit the `CERTIFICATES` array:

   ```js
   const CERTIFICATES = [
     { type: 'url',   src: 'https://verify-link...', issuer: 'Saylor Academy', name: 'Artificial Intelligence' },
     { type: 'image', src: 'certificates/your-file.png', issuer: 'IBM', name: 'Deep Learning Essentials' },
     { type: 'pdf',   src: 'certificates/your-file.pdf', name: 'Certificate name' },
   ];
   ```
   - `type: 'url'` — for certificates you can verify online (opens the link directly).
   - `type: 'image'` — for a scanned/screenshot certificate.
   - `type: 'pdf'` — for a certificate saved as a PDF.

   The array already includes entries for everything you've listed so far
   (Saylor Academy, Simplilearn ×2, IBM, Commonwealth AI Academy ×2, Cisco,
   plus your earlier 18 certificates) — just rename `src` to match your
   real file names once the files are in `certificates/`.

4. **Competition & event photos** — drop images into `gallery/`, then edit
   the `GALLERY` array in `script.js`:

   ```js
   const GALLERY = [
     { src: 'gallery/huawei-finals.jpg', caption: 'Huawei ICT Competition — Global Finals' },
   ];
   ```
   The Gallery page grid updates automatically — no HTML editing required.
   Until a photo file exists, its tile shows a placeholder label so nothing
   looks broken.

5. **Work videos** — drop `.mp4` files into `media/`, then edit the
   `WORK_VIDEOS` array in `script.js` with the file name, a title and a
   short description. This includes the Huawei ICT Competition clip, if
   you have one.

## Adding photos to the Gallery

Drop the image into `gallery/`, then add a line to the `GALLERY` list in `script.js`.
Two are waiting for your photos (commented out near the bottom of that list):
`gallery/tetfund-fair.jpg` (Tetfund Research Fair and Exhibition) and
`gallery/induction-oath-taking.jpg` (Induction and Oath Taking ceremony).
Save the photos with those names, remove the `//` in front of each line, and commit.

## The "global competition" story

The Huawei ICT Competition is called out in two places so it reads as a
real highlight rather than one line in a list:

- **Resume → Experience** — a gold-accented timeline entry ("Global
  Competition") describing advancing from the national stage in Nigeria
  to the global finals.
- **Gallery page** — its own intro line, plus space for photos/clips from
  the competition itself once you add them.

## Running it locally

No build step needed — it's plain HTML/CSS/JS. Open `index.html` in a
browser, or serve the folder with any static server, e.g.:

```
npx serve .
```

## Deploying

Upload the whole folder as-is to any static host (Netlify, Vercel, GitHub
Pages, Render static site). Keep the folder structure intact so the
relative paths (`certificates/…`, `gallery/…`, `media/…`, `image.png`)
keep working.

## Notes

- Theme toggle (top-right) switches between the dark espresso theme and a
  light parchment theme; the choice is remembered on return visits.
- On the Resume page, the "Print / Save as PDF" button gives visitors a
  clean, print-ready version of your resume.
- Mobile nav collapses into a hamburger menu below 720px width.
- Clicking a gallery photo opens it full-size in a lightbox; clicking a
  certificate card opens the image/PDF/verification link in a new tab.
