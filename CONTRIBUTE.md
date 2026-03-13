# Contributing to DashStudio

Thank you for your interest in contributing to DashStudio!

## Project Vision

DashStudio is a React component library for building pixel-aesthetic dashboards. The library focuses on:

- **Pixel-perfect aesthetics** — Sharp edges, no border-radius, pixel-art icons
- **CSS custom properties** — Theming without CSS-in-JS runtime overhead
- **Prop-driven data** — All data passed via props, no internal API calls
- **Independence** — Components are self-contained and independently testable

## Design Principles

### Pixel Aesthetic

- **No border-radius** — Enforced globally via `border-radius: 0 !important`
- **No box-shadows** — Flat design throughout
- **Pixel icons** — Use PixelIcon for all icons
- **Monospace fonts** — Use `var(--font-mono)` for labels and headings

### CSS Variables

All colors must use CSS custom properties:

```css
--bg          /* Background */
--card        /* Card background */
--accent      /* Primary accent color */
--text        /* Primary text */
--text-muted  /* Muted text */
--text-dim    /* Dimmed text */
--border      /* Border color */
--font-body   /* Body font */
--font-mono   /* Monospace font */
--grid        /* Base spacing unit (8px) */
```

### Spacing

Use `calc(var(--grid) * N)` for all margins, padding, and gaps:

```css
margin: calc(var(--grid) * 2);   /* 16px */
padding: calc(var(--grid) * 1);  /* 8px */
gap: calc(var(--grid) * 1.5);    /* 12px */
```

### Typography

Labels and headings use:

```css
font-family: var(--font-mono);
font-size: 11px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.06em;
```

## Component Categories

Add new components to the appropriate category folder:

| Category | Folder | Purpose |
|----------|--------|---------|
| Charts | `src/components/charts/` | Data visualization |
| Widgets | `src/components/widgets/` | Dashboard widgets |
| Sidebar | `src/components/sidebar/` | Navigation sidebar |
| Forms | `src/components/forms/` | Form inputs |
| Interaction | `src/components/interaction/` | Interactive elements |
| Layout | `src/components/layout/` | Layout containers |
| Overlay | `src/components/overlay/` | Modals, dialogs, toasts |
| Navigation | `src/components/navigation/` | Navigation components |
| Upload | `src/components/upload/` | File upload components |
| Chat | `src/components/chat/` | Chat UI components |
| Auth | `src/components/auth/` | Authentication components |
| Notes | `src/components/notes/` | Note-taking components |

## How to Add a New Component

### 1. Create the Component

Create `src/components/<category>/ComponentName.jsx`:

```jsx
import { PixelIcon } from '../../utils/PixelIcon';

export function ComponentName({ prop1, prop2 = 'default' }) {
  return (
    <div className="component-name">
      <span className="component-name__icon">
        <PixelIcon name="icon" size={16} />
      </span>
      <div className="component-name__content">{prop1}</div>
    </div>
  );
}
```

### 2. Create the Styles

Add styles to `src/styles/<category>.css`:

```css
.component-name {
  display: flex;
  align-items: center;
  gap: calc(var(--grid) * 1);
  background: var(--card);
  border: 1px solid var(--border);
  padding: calc(var(--grid) * 2);
}

.component-name__icon {
  flex-shrink: 0;
}

.component-name__content {
  color: var(--text);
  font-family: var(--font-mono);
}
```

### 3. Update CSS Index

Add import to `src/styles/index.css`:

```css
@import './category.css';
```

### 4. Export the Component

Add to `src/index.js`:

```js
// Category
export { ComponentName } from './components/category/ComponentName';
```

### 5. Add to Demo

Add a demo section in `demo/App.jsx` showing the component in action.

### 6. Add Documentation

Create `wiki/ComponentName.md` with:

- Component name as H1
- One-sentence description
- Installation (import line)
- Props table (Name/Type/Default/Description)
- Usage example
- 2-3 realistic examples
- Notes on edge cases or limitations

## Coding Conventions

### File Extensions

- Use `.jsx` for all React components (not `.tsx`)
- Use `.js` for utilities

### Exports

- **Named exports only** — No default exports for components
- **Consistent naming** — `export function ComponentName()`

### CSS Classes

- Follow BEM-inspired naming: `block__element--modifier`
- Examples: `modal__header`, `toast__item--error`, `button--primary`

### Prop Types

- Use React prop patterns (no TypeScript)
- Provide sensible defaults
- Document required vs optional props

### Icons

- Use `PixelIcon` component
- Available icons: `user`, `clipboard`, `eye`, `checkbox`, `settings`, `file`, `terminal`, `chart`, `search`, `close`, `info`, `warning`, `check`

### API Calls

- **Never** make internal fetch calls
- Pass all async logic via props/callbacks
- Components should be data-agnostic

## Adding Icons

To add a new icon to PixelIcon:

1. Edit `src/utils/PixelIcon.jsx`
2. Add the SVG path(s) to the `icons` object
3. Use a descriptive key name
4. Update the `available icons` list in README.md

## PR Guidelines

### Before Opening a PR

1. **One feature per PR** — Don't mix unrelated changes
2. **Follow Conventional Commits** — `type(scope): description`
3. **Run tests** — `npm run build` must pass
4. **Update docs** — Add wiki page and demo section
5. **Check exports** — Verify component is exported from index.js

### Commit Message Format

```
type(scope): brief description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat(overlay): add Modal component`
- `fix(widgets): correct time format in TimeWidget`
- `docs(wiki): add NoteCard documentation`

### Version Bumping

- Follow semantic versioning (semver)
- Update version in package.json for releases
- Use conventional commit messages to determine version bump

## What's Out of Scope

- **Router integration** — Components are router-agnostic
- **Internal fetch logic** — All API calls via props
- **Authentication** — Components don't manage auth state
- **Backend services** — Pure UI library only

## Getting Help

- Open an issue on Codeberg: https://codeberg.org/fauza/DashStudio
- Email: admin@fauza.dev

## License

By contributing to DashStudio, you agree that your contributions will be licensed under the MIT License.