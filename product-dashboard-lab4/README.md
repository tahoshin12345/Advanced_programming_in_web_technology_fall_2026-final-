# Product Dashboard — Next.js Lab 04

Advanced Web Technology · Fall 2026 · AIUB

MD. Tahoshin Iftakhar · ID: 24-56139-1

Lab 04 shows the same product data with CSR, SSR and SSG rendering.

## Features

- Rendering page with links to CSR, SSR and SSG
- CSR page loads products in the browser with Axios
- SSR page loads products on the server for every request
- SSG page loads products once at build time
- Each page shows the time the data was loaded

## Run

First start the NestJS backend on port 4000. This lab needs a production build:

```
npm install
```

```
npm run build
```

```
npm run start
```

Then open http://localhost:3000/rendering
