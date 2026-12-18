# THEBVK — portfolio

Static HTML, CSS and JavaScript. No build process, backend, analytics or runtime dependencies.

## Local preview (Windows)

Extract the ZIP. Open `index.html` in your browser, or run a local HTTP server from this directory if Python is installed:

```powershell
py -m http.server 8000
```

Open `http://localhost:8000` in your browser. Press Ctrl+C to stop the server.

## Deploy

1. Back up the existing site privately.
2. Copy `index.html`, `style.css`, `script.js` and the entire `assets` directory into the site's publishing directory. Do not upload the old resume or unused images. This README is for local reference and does not need to be deployed.
3. Remove old publicly hosted personal files, including the resume and scanned academic certificate. If the repository is public, remember that old commits may still contain those files. Do not delete or rewrite history without a private backup and a plan.
4. Preview the deployed site and check mobile layout, LinkedIn and university thesis links, floating cards, both lab scenarios, replay and reset. If using GitHub Pages, publish from the same configured branch and folder; preserve any existing CNAME/domain settings and DNS records.
5. Verify your professional claims, certification status and permission to share work-related metrics before publishing.

## Maintenance

- `index.html`: content, navigation and accessible markup.
- `style.css`: layout, responsive styling, portrait cards and lab visuals. Inter Display / Inter are used when installed, with system fallbacks. No external fonts are requested.
- `script.js`: navigation highlight and the local conceptual architecture simulation. No service calls or real company data.
- `assets/`: optimized public images (logo, portrait and AWS badge).

## Privacy

The site includes no public resume download, personal email, tracking or contact form. The robots meta directive requests that compliant search engines not index the site. It is not access control; anyone with the URL can view the site, images and source. The LinkedIn and thesis links may reveal your full identity. Previously indexed pages or public repository history may remain available.

The deployed site has not been verified. Local browser tests used an embedded copy because direct navigation was restricted in the test environment.
