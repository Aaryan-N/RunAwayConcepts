# Run Away Concepts website

The studio site: https://aaryan-n.github.io/RunAwayConcepts/

- **Change it:** links, socials and the games board are in `src/studio.ts`. The page itself is `src/App.tsx`, and the styles are in `src/index.css`.
- **Run it:** `npm install`, then `npm run dev`.
- **Publish it:** push to `main`. GitHub Actions builds the site and puts it on GitHub Pages.
- **Moving to a domain:** set `base` to `/` in `vite.config.ts` and update the `og:` addresses in `index.html`.

## Where the components come from

| Library | Used for | File |
| --- | --- | --- |
| kobra | Logo made of dots | `src/components/ui/halftone-dots.tsx` |
| beUI | Split-flap games board | `src/components/motion/split-flap.tsx` |
| HorizonX | Stretchy game art | `src/components/elastic-mesh.tsx` |
| Libraries.dev | Liquid metal question mark | `metal-fx` package |
| Bencho | Picture strip | `src/components/bencho/` |
| affectUI | About text reveal | `src/components/ui/text-reveal.tsx` |
| EvilCharts | Ideas chart | `src/components/evilcharts/` |
| BoardUI | Phone menu | `src/components/base/` |
| Arc | Footer | `src/components/arc/` |
| Transitions.dev | Buttons, arrows and headline entrance | end of `src/index.css` |
