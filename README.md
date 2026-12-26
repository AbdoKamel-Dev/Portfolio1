# Portfolio1 — my portfolio site

Live site: https://abdokamel-dev.github.io/Portfolio1/

My personal portfolio: about, education, experience, skills, projects, certificates and contact, plus a feedback form and a services and packages section. Plain HTML, CSS and JavaScript, published with GitHub Pages. No build step and no dependencies.

## Files

- `index.html` - every section of the page.
- `style.css` - the design, the light and dark themes, and the responsive layout.
- `script.js` - the site data (look for `PORTFOLIO_DATA` near the top of the file), the theme toggle, the mobile menu, the scroll effects, the canvas animation and the feedback form.
- `assets/images/` - the profile photo and the project images.
- `assets/certificates/` - the certificate files linked from the certificates section.
- `assets/cv.pdf` - the CV linked from the site.

## Running it locally

Open `index.html` in a browser, or serve the folder with any static file server. There is nothing to install.

## Editing the content

The projects, certificates, skills and links are in `PORTFOLIO_DATA` in `script.js`. The section markup is in `index.html`.

## Note on the feedback form

The feedback form needs a Supabase project to store submissions. Until that is configured it shows a notice that it is not active and saves nothing.

## Older version

The first version of the site is in [Portfolio](https://github.com/AbdoKamel-Dev/Portfolio). That address now redirects here.
