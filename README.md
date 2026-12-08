# Portfolio — Mohammad Mudasir Baba

A static website: plain HTML, CSS and JavaScript. No build step.

```
portfolio/
├── index.html      all content (edit text, links and image paths here)
├── style.css       design (colours are variables at the top)
├── script.js       behaviour (menu, filters, image loading, lightbox)
└── assets/
    ├── profile.jpg                       <- your photo
    ├── Mohammad-Mudasir-Baba-CV.pdf      <- optional CV (button appears automatically)
    ├── projects/
    └── certificates/
```

## Preview locally
- Quick look: double-click `index.html`.
- Better (the CV button check needs a server): in this folder run `python3 -m http.server 8000`, then open http://localhost:8000.

## Publish on GitHub Pages
1. Create a GitHub repository (for a personal site, name it `<username>.github.io`).
2. Upload everything in this folder so `index.html` is at the top level of the repository.
3. Go to Settings → Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<username>.github.io/`.

## Files to replace or edit before publishing
| What | Where |
|---|---|
| Profile photo | `assets/profile.jpg` |
| Project images | `assets/projects/robotic-arm.jpg`, `abu-robocon.jpg`, `steel-segmentation.jpg`, `lattice-fea.jpg`, `radar-bot.jpg` |
| Extra gallery images (optional) | same names with `-2` and `-3`, e.g. `robotic-arm-2.jpg` |
| Certificates | `assets/certificates/ioqm-certificate.jpg`, `nsec-certificate.jpg`, `nsea-certificate.jpg` |
| GitHub / LinkedIn | the two `href="#"` links in the Contact section of `index.html` |
| CV | `assets/Mohammad-Mudasir-Baba-CV.pdf` |
| Other olympiad results | add `<li>` lines inside the `other-list` in the Olympiads card of `index.html`; the block appears automatically |
| IoU / Dice score | commented placeholder inside Project 3 in `index.html`; add only a verified number |

Missing images never show a broken icon: the labelled placeholder stays until the file exists. Use JPG files with exactly these names (or change the `data-img` path in `index.html`).
