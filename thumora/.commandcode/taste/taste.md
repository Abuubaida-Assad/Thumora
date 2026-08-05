# Code Preferences
See [code-preferences/taste.md](code-preferences/taste.md)
# Tooling

- Preferred frontend stack: React 19, TypeScript, Vite, TailwindCSS, Framer Motion, Lucide React Icons. Confidence: 0.7
- Prefers clsx + tailwind-merge wrapped in a `cn()` utility for className merging. Confidence: 0.7
- Prefers Swiper JS for carousels and React CountUp + React Intersection Observer for scroll-triggered animations. Confidence: 0.6

# Workflow

- Prefers verifying builds with `tsc -b` (type checking) and `npm run build` (production build) after each significant change. Confidence: 0.8
- Prefers isolating rendering bugs by replacing complex component trees with a minimal inline render (e.g., a single `<h1>`) to determine whether the issue is in the CSS framework or component code. Confidence: 0.7
- Prefers verifying that custom CSS classes actually appear in built output (e.g., grepping `dist/assets/*.css`) when styling issues arise. Confidence: 0.6
- Prefers reading existing files to understand the current project state before making modifications. Confidence: 0.6
