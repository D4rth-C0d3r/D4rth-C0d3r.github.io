# d4rth-c0d3r.github.io

My portfolio, built with [Astro](https://astro.build) and hosted on GitHub Pages.

```bash
npm install
npm run dev       # live preview while editing
npm run build     # build into dist/
```

## Add a project

Create `src/content/projects/<name>.md`. The fields are defined in `src/content.config.ts`;
only `title`, `summary` and `order` are required. Any text below the fields becomes the
project's own page at `/projects/<name>/`, linked from the home page.

## Update the resume

Edit `resume/resume.tex`, then:

```bash
cd resume && lualatex resume.tex && cp resume.pdf ../public/sahil-bhonsle-resume.pdf
```

This is the public version: no phone number, client names, or unreleased work.
