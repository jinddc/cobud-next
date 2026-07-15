# Icon conventions

Use the repository icon contract instead of rendering raw library icons with
consumer-specific dimensions throughout the application.

## Sources

Supported sources are:

- SVG-based React icon libraries through `Icon`;
- the project SVG sprite through `SpriteIcon`;
- custom SVG components that preserve a valid `viewBox` and inherit color.

Icon fonts are legacy or project-specific. Do not introduce a new icon font when
an SVG source is available.

## Size contract

Use semantic sizes:

- `sm`: 16px
- `md`: 20px
- `lg`: 24px

Numeric sizes are allowed only for a confirmed exceptional design requirement.
Do not use arbitrary values across consumers.

## Geometry

Reusable SVG assets should:

- use a consistent `0 0 24 24` viewBox when practical;
- omit fixed consumer width and height;
- inherit color with `currentColor`;
- preserve one coherent stroke or fill family inside the same interface;
- keep optical padding consistent.

A shared geometric box does not guarantee equal optical weight. Apply a local
asset correction only when rendered comparison shows a real mismatch. Do not
scatter arbitrary `scale()` corrections through consuming components.

## Accessibility

Decorative icons are hidden from assistive technology by default.

Meaningful standalone icons require `decorative={false}` and a concise `label`.
An icon beside visible text is usually decorative because the text already
provides the accessible name.

## Storybook and verification

Use the `UI/Icon` stories to compare semantic sizes, visual families, text or
button alignment, meaningful labels, and sprite sources.

Tests should verify the size contract, accessibility behavior, and sprite
reference. Avoid testing SVG path data or utility-class strings.
