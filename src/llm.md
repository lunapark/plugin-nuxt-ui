Nuxt UI is a collection of reusable components.

The app is already wrapped in Nuxt UI's `App`: toasts, tooltips and overlays work without adding a wrapper.

Use the tokens for every color/length unless not available.

Icons MUST use icones.js format `<collection>:<icon>` (e.g. "lucide:house", "heroicons:check-circle").

Theme the app through `internals` in `src/.plugins/nuxt-ui.json`, typed by `listPlugins({ mode: ["config"] })`: `colorMode`, `theme.colors` (Tailwind palette names per role), `theme.radius`, `theme.size`, `theme.fonts`, `theme.variants`, and `theme.tokens`, which maps a `--ui-*` variable to a shade of the primary or neutral palette per mode, e.g. `{ "--ui-bg": { "light": 50, "dark": 950 } }`. Prefer this over overriding `--ui-*` variables in `.inject/style.css`.
