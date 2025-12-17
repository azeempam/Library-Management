# Library Management — Frontend & Backend

This repository contains a simple ASP.NET Core backend and a React + TypeScript frontend (Vite).

Quick start (backend):

```bash
# from repository root
dotnet restore
dotnet run
```

Frontend (development):

```bash
cd ClientApp
npm install
npm run dev
```

Notes:
- Backend serves API under `/api/*`. The frontend expects auth endpoints at `/api/auth/*` and books endpoints at `/api/books`.
- To deploy the frontend to production, build the client (`npm run build`) and copy the `dist` output into the ASP.NET Core `wwwroot` directory.
