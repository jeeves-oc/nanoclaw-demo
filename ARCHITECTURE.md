# NanoClaw Demo Site Architecture

## Stack Selection

### Core Framework: Astro
**Why Astro:**
- Zero JavaScript by default - ships only what's needed for interactivity
- Superior static site performance (perfect for GitHub Pages)
- Component islands architecture - React only where needed
- Built-in image optimization and asset handling
- Excellent developer experience with hot module reload
- Native TypeScript support with strict mode

### UI Layer: React + Framer Motion
**Why React Islands:**
- Use static HTML for content-heavy sections
- Hydrate only interactive components (animations, interactive demos)
- Framer Motion provides production-grade animation primitives
- Familiar component model for complex interactions

**Why Framer Motion:**
- Declarative animation API - cleaner than GSAP for React
- Spring physics and gesture support out of the box
- Layout animations and shared element transitions
- 60fps performance with GPU acceleration
- Excellent TypeScript support

### Styling: Tailwind CSS v4
**Why Tailwind:**
- Rapid prototyping with utility-first approach
- Consistent design system via configuration
- Tree-shaking eliminates unused styles
- JIT compiler for minimal CSS output
- New v4 Vite plugin for faster builds

## Architecture Decisions

### Static Generation
- **Output:** Static HTML/CSS/JS bundle
- **Deployment:** GitHub Pages via `/dist` folder
- **Build:** Single `npm run build` command
- **Preview:** `npm run preview` for production testing

### Performance Strategy
1. **Minimal JavaScript:** Astro components render to static HTML
2. **Island Hydration:** React components load only when visible
3. **Asset Optimization:** Built-in image optimization, lazy loading
4. **Code Splitting:** Automatic per-route and per-component splitting

### Project Structure
```
demo-site/
├── src/
│   ├── components/       # React island components
│   ├── layouts/          # Astro layout templates
│   ├── pages/            # File-based routing
│   └── styles/           # Global CSS and Tailwind
├── public/               # Static assets (copied as-is)
├── dist/                 # Build output (for GitHub Pages)
└── astro.config.mjs      # Build and deployment config
```

### GitHub Pages Configuration
- **Site URL:** `https://anthropics.github.io/nanoclaw`
- **Base path:** `/nanoclaw` (configured in astro.config)
- **Deployment:** GitHub Actions workflow on push to main
- **Permissions:** Automated via deploy-pages action

## Development Workflow

### Local Development
```bash
npm run dev          # Start dev server at localhost:4321
npm run build        # Type-check and build for production
npm run preview      # Preview production build locally
```

### Deployment
Push to `main` branch triggers automatic deployment via GitHub Actions.

Manual deployment:
```bash
npm run deploy       # Alias for build, can add gh-pages push if needed
```

## Key Technical Choices

### TypeScript Strict Mode
- Type safety across all components
- Better IDE support and autocomplete
- Catch errors at compile time

### Tailwind v4 (Latest)
- Vite plugin integration (faster than PostCSS)
- Modern CSS features (container queries, cascade layers)
- Smaller runtime footprint

### React 19
- Latest concurrent features
- Better hydration performance
- Enhanced hooks and Suspense support

### Framer Motion 12
- Latest animation primitives
- Improved bundle size with tree-shaking
- Better TypeScript inference

## Performance Targets
- **First Contentful Paint:** < 1s
- **Time to Interactive:** < 2s
- **Lighthouse Score:** 95+ across all metrics
- **Bundle Size:** < 50KB initial JS (excluding React for interactive islands)

## Alternatives Considered

**Next.js:** Excellent framework but heavier bundle size and more complex static export. Overkill for a demo site.

**Vite + React:** Full SPA would ship unnecessary JavaScript. Astro's island architecture is more efficient.

**SvelteKit:** Strong contender, but React + Framer Motion ecosystem is more mature for premium animations.

**Vanilla + Tailwind:** Maximum performance but slower development velocity and manual work for animations.

## Conclusion

Astro + React Islands + Framer Motion + Tailwind provides the optimal balance of:
- **Premium feel:** Smooth animations via Framer Motion
- **Performance:** Static-first with minimal JavaScript
- **Developer experience:** Modern tooling, fast builds, type safety
- **Deployment:** Simple GitHub Pages workflow
- **Maintainability:** Popular stack with strong ecosystem support
