# React + TypeScript + Vite

## Connecting to the API

The client uses the Express API for enquiries and project content. For local development, start the server on port `5000` and the Vite client on port `5173`; Vite proxies `/api` requests to the server. Configure the server's MongoDB connection with `server/.env`. For a deployed API, set `VITE_API_URL` to the API server origin (without the `/api` suffix) and set the server's `CORS_ORIGIN` to the client origin.

The admin area uses an HTTP-only session cookie and requires `ADMIN_USERNAME`, an `ADMIN_PASSWORD` of at least 12 characters, and an `ADMIN_SESSION_SECRET` of at least 32 characters on the server. Use HTTPS in production and keep the client and API on the same site so the session cookie is sent. Project CRUD and the enquiry inbox are protected; service content and calculator pricing remain browser-local.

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
