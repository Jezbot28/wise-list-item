# wise-list-item

A base `ListItem` React component adapted to the 10 variants of the [Wise Design System "List item" component](https://www.figma.com/design/pApRcCWxZIwsCFAS8p9SLt/Wise-Design-System--2025--UI-Kit--Community-?node-id=74-1882) (button, checkbox, radio, icon button, navigation, no action, switch, prompt, inactive, disabled/cancelled).

## Approach

Instead of one component per variant, there's a single `ListItem` (`src/components/ListItem.tsx`) built around three slots:

- `leading` — avatar, currency flag, or icon
- `title` / `description` — the two text lines (`descriptionPosition` handles the one variant where the label sits above the value instead of below)
- `trailing` — whatever accessory the variant needs (button, checkbox, radio, icon, plain text) — the base component has no idea what's in there

Two extra props cover the remaining structural differences: `footer` (the warning banner row in the "prompt" variant) and `inactive` (dashed border + muted state, as in "Connect an account").

See `src/App.tsx` for all 10 variants rendered side by side, and `src/components/primitives.tsx` for the placeholder Avatar/Button/Checkbox/Radio/Icon/Banner components used to fill the slots — swap these for your real design system components.

## Getting started

```bash
npm install
npm run dev
```
