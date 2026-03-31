# Interview Portal App

This is for a small full-stack interview demo built with:

- **Frontend:** React + Vite
- **Backend:** ASP.NET Core Web API (.NET 8)
- **Security Demo:** JWT-based login + role-based authorization
- **UI:** Sidebar, breadcrumbs, dashboard, project list, applications page, users page

## Demo users

- **Admin** → `admin@portal.com` / `Admin123!`
- **Manager** → `manager@portal.com` / `Manager123!`
- **Viewer** → `viewer@portal.com` / `Viewer123!`

## Folder structure

- `backend/InterviewPortal.Api` → ASP.NET Core API
- `frontend` → React app

## Run backend

Open terminal in `backend/InterviewPortal.Api`

``` bash
dotnet restore
dotnet run
```

The API should start on a URL similar to:

- `https://localhost:7084`
- `http://localhost:5202`

Swagger will also open in development.

## Run frontend

Open another terminal in `frontend`

```bash
npm install
npm run dev
```

Open:

- `http://localhost:5173`

## Important note

The frontend calls `https://localhost:7084` by default.

If backend starts on a different HTTPS port, update these files with your actual port:

- `frontend/src/pages/LoginPage.jsx`
- `frontend/src/pages/DashboardPage.jsx`
- `frontend/src/pages/ProjectsPage.jsx`
- `frontend/src/pages/ApplicationsPage.jsx`
- `frontend/src/pages/UsersPage.jsx`

Replace `https://localhost:7084` with your backend URL.

## Explanation

> I developed this enterprise access management portal using React for the frontend and ASP.NET Core for the backend. The application implements role-based access control, secure authentication using JWT, and dynamic dashboards. It is designed with a clean and scalable architecture, focusing on usability, modularity, and real-world enterprise use cases.

