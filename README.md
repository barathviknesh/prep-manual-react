# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


// NOTES:-

Here’s the difference:

react-dom:
This is the package that lets React interact with the DOM (web page). It’s required for rendering React components in the browser.

react-router-dom:
This package provides routing features for React web apps (navigation, URLs, links, etc.). It lets you create multi-page experiences in a single-page React app.

Summary:

react-dom is for rendering React to the browser.
react-router-dom is for navigation and routing in React web apps.

"package-lock.json ensures reproducible builds by locking the full dependency tree, so everyone working on the project gets the same versions of all packages."