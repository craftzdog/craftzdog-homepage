# Takuya's Homepage

[https://www.craftz.dog/](https://www.craftz.dog/)

A voxel campfire diorama fills the screen. Hover over an object (tap it on a phone) to see where it
leads, and click it to open that page in a pixel-art panel over the scene.

## Stack

- [Waku](https://waku.gg/) - A minimal React framework with React Server Components, built on Vite
- [Three.js](https://threejs.org/) with [React Three Fiber](https://r3f.docs.pmnd.rs/) - Renders the diorama with WebGPU (WebGL as a fallback)
- [Tailwind CSS](https://tailwindcss.com/) - Styles
- [MDX](https://mdxjs.com/) - The Works pages
- [Vite+](https://viteplus.dev/) - Formatting, linting, type checking and tests (`vp`)

## Getting started

```sh
vp install
vp run dev     # http://localhost:3000
```

| Command                 | What it does                                                         |
| ----------------------- | -------------------------------------------------------------------- |
| `vp check`              | Format, lint and type check                                          |
| `vp test`               | Run the unit tests                                                   |
| `vp run build`          | Build the static site into `.vercel/output` for Vercel               |
| `vp run build:images`   | Write the web-sized images into `public/images` from `resources/`    |
| `vp run capture:stills` | Capture the social card and the fallback still from the running site |

`resources/` holds the original images and the Blender file of the diorama. It isn't in the
repository; `public/` has the copies the site serves.

## Project structure

```
$PROJECT_ROOT
├── src
│   │   # Routes (Waku's file-based router)
│   ├── pages
│   │   # Feature modules: the diorama, the panel, works and illustrations
│   ├── features
│   │   # Shared components
│   ├── components
│   │   # Works (MDX) and the list of illustrations
│   └── content
│   # Scripts for images and stills
├── scripts
│   # Static files: images and the diorama model
└── public
```

## License

MIT License.

You can create your own homepage for free without notifying me by forking this project under the following conditions:

- Add a link to [my homepage](https://www.craftz.dog/)
- Do not use the 3D diorama or its voxel dog

Check out [LICENSE](./LICENSE) for more detail.

---

Struggling to reduce your cognitive debt in agentic coding? Check out my note app, Inkdrop:

[![Inkdrop](./public/images/works/inkdrop_banner.webp)](https://www.inkdrop.app/?utm_source=github.com&utm_medium=referral&utm_content=craftzdog-homepage-readme)
