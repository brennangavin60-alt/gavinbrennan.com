# gavinbrennan.com

My personal website. Live at **[gavinbrennan.com](https://gavinbrennan.com)**.

Plain HTML, CSS and JavaScript with no build step, deployed on Netlify.

## Built with

- [three.js](https://threejs.org) for the 3D hero scene
- [GSAP](https://gsap.com) + ScrollTrigger for scroll animations
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling

## Structure

| Path | What's there |
|---|---|
| `index.html` | The whole homepage, one labelled section at a time |
| `blog/` | Blog posts |
| `assets/js/data.js` | Press articles and the blog post list |
| `assets/js/hero3d.js`, `scene.js` | The 3D hero |
| `assets/css/style.css` | Styles, with colours and fonts at the top |

## Run it locally

```bash
npx serve .
```

Or just open `index.html` in a browser.
