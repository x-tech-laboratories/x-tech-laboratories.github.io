# X-Tech Laboratories website

<a href="https://liberapay.com/BeatLink/donate"><img alt="Donate using Liberapay" src="https://liberapay.com/assets/widgets/donate.svg"></a> <a href="https://ko-fi.com/I4V52ANK6N"><img alt="Support me on Ko-fi" src="https://ko-fi.com/img/githubbutton_sm.svg"></a>

Source for <https://x-tech-laboratories.github.io>, the home page of the X-Tech Laboratories community.

Built with the [X-App site framework](https://github.com/x-tech-laboratories/X-App#a-static-site) and drawn in
[Halon](https://github.com/x-tech-laboratories/Halon/tree/main/halon), like the X-apps. Pages are MDX files in
`src/content/docs/`, and the sidebar is set in `site.config.ts`. Search, each page's outline and the light and
dark themes come with the framework.
The logo, hero image and favicon come from
the `branding/` folder of the [organisation's `.github` repository](https://github.com/x-tech-laboratories/.github), checked out as
the `org/` submodule; update it by hand with `git submodule update --remote org` when the branding changes.

## Develop

```sh
git submodule update --init   # the org/ folder: logos and icons from x-tech-laboratories/.github
npm install
npm run dev     # live preview at http://localhost:4321; search works on a build
npm run build   # static site in dist/, with the search index
npm run preview # serves dist/ at http://localhost:4322
```

Pushes to `main` build and deploy to GitHub Pages through `.github/workflows/deploy.yml`.

## Testing

`npm test` checks the rule ids. CI runs the tests, the build and an internal link check on every push to `main`.

## Licence

Code is licensed under the [MIT licence](LICENSE). Written content in `src/content/` is licensed
under [CC BY-SA 4.0](LICENSE-docs).
The "Get it on Obtainium" badge, `public/obtainium.png`, which the apps' READMEs and releases show, is
[Obtainium's own](https://github.com/ImranR98/Obtainium/tree/main/assets/graphics), under GPL-3.0.
