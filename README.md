# NanoClaw Demo Site

A premium demo site for NanoClaw - container-isolated AI agents built for auditability.

**Live Site:** https://jeeves-oc.github.io/nanoclaw-demo/
**Repository:** https://github.com/jeeves-oc/nanoclaw-demo

## Overview

This demo site is designed specifically for senior Microsoft engineers, emphasizing:
- **Security through OS-level container isolation**
- **Radical simplicity** (3,900 vs 434,000 lines)
- **Auditability as a security feature**
- **Technical depth and proof points**

## Tech Stack

- **Astro 5.18** - Static site generation
- **React 19** - Interactive components
- **Framer Motion 12** - Smooth animations
- **Tailwind CSS 4** - Utility-first styling
- **TypeScript** - Type safety

## Local Development

```bash
# Clone the repository
git clone https://github.com/jeeves-oc/nanoclaw-demo.git
cd nanoclaw-demo

# Install dependencies
npm install

# Start development server
npm run dev
# Site runs at http://localhost:4321/nanoclaw-demo/

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Design System

The site implements a comprehensive dark-themed design system:
- Custom CSS variables for colors, typography, spacing
- Premium animations with purposeful motion
- Responsive breakpoints (mobile-first)
- Accessibility-focused (WCAG AA compliant)

See `/src/styles/global.css` for the complete design system implementation.

## Project Structure

```
src/
  components/          # React components
    Hero.tsx          # Hero section with animated intro
    SecurityArchitecture.tsx  # Container isolation details
    SimplicitySection.tsx     # Code size comparison
    Capabilities.tsx          # Feature showcase
    SetupSection.tsx          # AI-native setup flow
    TrustSection.tsx          # Verification and CTAs
    Navigation.tsx            # Sticky nav with smooth scroll
  pages/
    index.astro       # Main landing page
  styles/
    global.css        # Design system tokens and base styles
```

## Content Strategy

The site follows a strict content strategy targeting skeptical senior engineers:

1. **Hero** - Establish credibility in 3 seconds with container isolation claim
2. **Security** - Prove OS-level isolation vs application-level
3. **Simplicity** - Make 3,900 vs 434,000 line comparison visceral
4. **Capabilities** - Show real power through composability
5. **Setup** - Demonstrate AI-native 8-minute setup
6. **Trust** - Challenge them to audit the code themselves

## Design Principles

- **Direct, not decorative** - Every animation serves a purpose
- **Technical precision** - Exact numbers, real proof points
- **Information density** - Senior engineers can handle complexity
- **Respect expertise** - No hand-holding or marketing fluff

## Deployment

The site automatically deploys to GitHub Pages via GitHub Actions on every push to `main`:
- **Production URL:** https://jeeves-oc.github.io/nanoclaw-demo/
- **Base path:** `/nanoclaw-demo`
- **Build type:** GitHub Actions workflow
- **Static output:** Astro builds to `/dist` with full asset optimization

The deployment workflow:
1. Pushes to `main` trigger the GitHub Actions workflow
2. Dependencies are installed and site is built
3. Built assets are deployed to GitHub Pages
4. Site is live within 2-3 minutes

To deploy manually, push to the `main` branch:
```bash
git push origin main
```

## License

MIT
