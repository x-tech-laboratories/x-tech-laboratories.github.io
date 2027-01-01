# Instructions for AI agents

This repository is the X-Tech Laboratories website, a static site built with the X-App site framework (`x-app-site`).

- Page content lives in `src/content/docs/` as MDX; the frontmatter `title` is the page heading, so do not add an H1.
- The site is in English only; there are no translations.
- The sidebar and site settings are in `site.config.ts`; pages are ordered by `sidebar.order` in their frontmatter.
- `org/` is a submodule of the organisation's `.github` repository; change logos and icons there, never in `org/`, and do not copy them into this repository.
- Prefer Markdown and the framework's components (`Card`, `CardGrid`, `LinkCard` and `Aside` from
  `@x-tech-laboratories/x-app/web/react/site`); do not add dependencies without a clear need.
- Keep the wording plain and the claims honest; do not invent statistics, members or partners.
- Keep any code simple and readable enough for a person to maintain without AI.
- Push to `main` directly; CI and the deploy run once on the push, and a failed run is fixed in the next commit.

## X-Tech standards

- Follow the [Application Standard](https://x-tech-laboratories.github.io/standards/application/) and the
  [Design Guidelines](https://x-tech-laboratories.github.io/standards/design/), whose source is `src/content/docs/standards/`
  in [x-tech-laboratories.github.io](https://github.com/x-tech-laboratories/x-tech-laboratories.github.io). Ask before
  changing either, since a change applies to every X-app.
- Use [X-App](https://github.com/x-tech-laboratories/X-App) and [Halon](https://github.com/x-tech-laboratories/Halon)
  before writing your own code: check the module table in the X-App README first.
- A feature another app could use belongs in X-App, its styles included, with tests and a README row. If that is out
  of reach, open an issue for it in X-App.
