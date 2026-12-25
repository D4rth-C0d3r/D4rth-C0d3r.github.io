# d4rth-c0d3r.github.io

My portfolio, built with [Astro](https://astro.build) and hosted on GitHub Pages.

```bash
npm install
npm run dev       # live preview while editing
npm run build     # build into dist/
```

## Add a project

Create `src/content/projects/<name>.md`:

```yaml
---
title: My project
description: One or two sentences, shown on the project card and in search.
date: 2026-12-25        # newest project is listed first
tags: [esp32, cpp]
draft: true             # remove to publish
---
```

The text below the fields becomes the project's page at `/projects/<name>/`.

## Edit your details

Name, intro, contact links, experience, skills and education are all in `src/site.yaml`.
Colours are at the top of `src/styles/global.css`.

## Update the resume

Edit `resume/resume.tex`, then:

```bash
cd resume && lualatex resume.tex && cp resume.pdf ../public/sahil-bhonsle-resume.pdf
```

Keep the experience section in `src/site.yaml` in step with it.

This is the public version: no phone number, client names, or unreleased work.

## Credits

Based on [minimalistic-portfolio](https://github.com/imwqqz/minimalistic-portfolio) by imwqqz,
under the MIT licence in `THEME-LICENSE`.
