# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Security

- **Content-Security-Policy**: the build (`vite.config.ts` `cspPlugin`) injects a
  CSP meta tag into `dist/index.html` only. Dev mode is exempt because the
  react-refresh preamble and HMR websocket cannot pass `script-src 'self'`.
  A meta tag cannot express `frame-ancestors`, so if the site is hosted
  somewhere clickjacking matters, also send headers from the host:
  `Content-Security-Policy: frame-ancestors 'none'` and
  `X-Content-Type-Options: nosniff`.
- **Fonts**: fonts are self-hosted via `@fontsource-variable/geist`. Do not
  re-add external font CDN links; if Plus Jakarta Sans or JetBrains Mono are
  wanted at their original weight, install the matching `@fontsource` packages.
- **Third-party requests**: the app makes none at runtime. Keep it that way
  unless the CSP is updated too.
- **Kokonut UI registry**: components come from `https://kokonutui.com/r/{name}.json`
  via the shadcn CLI. That registry is third-party code entering the repo, so
  diff-review every file it writes (`src/components/kokonutui/`) and any
  dependency it adds to `package.json` before committing an install.
