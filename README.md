# shfq-sk.github.io

Personal portfolio of Shafeeq Shaik: a one-page [Astro](https://astro.build) site, live at <https://shfq-sk.github.io>.

## Edit the content

All text is in [`src/data/content.js`](src/data/content.js). You do not need to touch any other file to update jobs, projects, skills or contact links.

The headshot is `public/images/shafeeq.webp` (`profile.photo`; if empty, initials show). Crop new photos square and remove location metadata before adding them.

To add project photos or screenshots, put them in `public/images/` and add this to the project (clicking one opens it full size):

```js
images: [{ src: '/images/name.jpg', alt: 'What it shows', width: 900, height: 600 }],
```

## Run it locally

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, and `npm run preview` serves that build.

## Deploy

Every push to `main` builds and publishes the site through GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). The repository's Pages source must be set to **GitHub Actions**.
