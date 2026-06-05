# 🧠 Dhaval Smart | Interactive 3D AI & ML Engineer Portfolio

<div align="center">
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Three.js-0.182-black?style=for-the-badge&logo=threedotjs" alt="Three.js" />
  <img src="https://img.shields.io/badge/R3F-9.4-purple?style=for-the-badge&logo=react" alt="React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP-3.14-green?style=for-the-badge&logo=greensock" alt="GSAP" />
  <img src="https://img.shields.io/badge/Vite-7.2-646CFF?style=for-the-badge&logo=vite" alt="Vite" />
</div>

<br/>

An immersive, hand-drawn **3D WebGL portfolio** for **Dhaval Smart** — an AI & Machine Learning Engineer, 3× hackathon winner, and published researcher. Instead of a scrolling page, you walk through a sketch-style world: a corridor of doors that open into themed rooms for the story, projects, achievements, and contact.

> [!NOTE]
> Enable hardware acceleration in your browser for the smoothest 60 FPS experience.

## 🚪 The Rooms

| Room | What's inside |
| --- | --- |
| **The Corridor** | Entry hallway with the giant hand-drawn **DHAVAL** name and doors to every room. |
| **About** | Fly through the sky past milestones — name & tagline, **Awards** cards (9 wins · 11 competitions · 3 papers), **Journey** islands (UG 2022–2026 & ML Internship), and poppable **Skill balloons** (Python, PyTorch, TensorFlow, FastAPI, Flutter, Ollama, LangChain, Dart, Claude). |
| **The Gallery** | A clothesline of project cards — Aether, ShadowEcho, Lexnova, InfraPulse, BeatLens, Aion, Tempest Sense, Poseidon Watch, Parkinson's AI — each flippable for the description, live link, and hand-drawn tech-stack logos. |
| **The Studio** | A rotating monitor tower of **achievements**: hackathon wins (TVs), research papers (monitors), and competitions & certifications (phones). Click a screen for details. |
| **Contact** | A message-in-a-bottle scene with floating barrels linking to LinkedIn, GitHub, Email, and Research. |

## 🛠️ Tech Stack

- **Rendering:** React 19, Three.js, React Three Fiber, @react-three/drei, @react-three/postprocessing
- **Animation:** GSAP (timelines, ScrollTrigger-style camera flights)
- **Build:** Vite 7 + `vite-plugin-compression`, SCSS
- **Assets:** hand-drawn `.webp`/`.png` textures, custom brush-stroke reveal shaders, positional audio

## ⚡ Performance Notes

The experience streams a lot of hand-painted art, so loading is tuned for the real web:

1. **Core-first loading** — only the entrance/corridor textures load up front; every room's textures are deferred to browser idle, so the scene appears fast instead of waiting on the whole world.
2. **Right-sized textures** — logos/balloons/islands are stored at display resolution (see `scripts/optimize_textures.cjs`), keeping the runtime payload small.
3. **Async shader warm-up** — `RoomWarmup` pre-compiles room materials off-screen via `gl.compileAsync` during the preloader to avoid first-entry stutter.
4. **Adaptive device tiering** — detects memory / CPU / viewport to scale DPR, antialiasing, and how aggressively textures preload.
5. **SEO fallback** — a visually-hidden semantic DOM tree mirrors the 3D content for crawlers.

## 🏗️ Scene Architecture

```mermaid
graph TD;
    A[App.jsx] --> B[SceneProvider Context];
    A --> C[Canvas];
    A --> D[2D DOM / SEO / HUD];

    C --> E[Experience.jsx];
    E --> F[RoomWarmup Pre-compiler];
    E --> G[Infinite Corridor Manager];

    G --> H[Gallery Room];
    G --> I[Studio Room];
    G --> J[Contact Room];
    G --> K[About Room];

    H -.-> L{useTexture / useLoader};
    L -.-> M(GPU Memory);
```

## 💻 Local Development

Requires **Node.js v20+**.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build + preview (best for performance testing)
npm run build
npm run preview
```

> [!TIP]
> After adding new image art to `public/textures/`, run `node scripts/optimize_textures.cjs` to keep the runtime textures right-sized — an image only needs to be about as large as it appears on screen.

## 📫 Contact

- **GitHub:** [Dhavalnvm](https://github.com/Dhavalnvm)
- **LinkedIn:** [dhaval-smart](https://www.linkedin.com/in/dhaval-smart-61065424b/)
- **Email:** dhavalasmart@gmail.com

---

*Built by Dhaval Smart. The 3D corridor template and hand-drawn art style originate from the open-source ["ITom" creative-developer portfolio](https://itomdev.com) by Tomasz Szmajda, customized here for an AI/ML engineering portfolio.*
