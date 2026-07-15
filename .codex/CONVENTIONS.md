# Project Conventions

- Page-specific sections belong in `src/modules/<module>/components`.
- Shared primitives belong in `src/components/ui` only after cross-module reuse is clear.
- Promote repeated semantic values to `src/design/tokens.css`; keep one-off styling local.
- Keep typed mock data near the owning module.
- Reusable components need meaningful Storybook states.
- Test observable behavior and accessibility contracts, not Tailwind class strings.
- Add GSAP only for confirmed animation; respect reduced motion and clean up contexts.
- Add Three.js only for confirmed 3D; isolate WebGL and provide a static fallback.
