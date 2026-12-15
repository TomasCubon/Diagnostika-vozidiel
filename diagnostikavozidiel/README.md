# Diagnostikavozidiel

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.1.

## Development server

Install and start the FastAPI backend first:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

The API is available at `http://localhost:8000`; interactive API documentation is at
`http://localhost:8000/docs`. On first startup, the backend creates `backend/garage.db` and seeds
the three sample vehicles. The SQLite database is kept between restarts.

Set `ADMIN_EMAILS` to a comma-separated list of Firebase account emails before starting the backend.
Matching accounts receive the admin role; all other authenticated accounts receive the mechanic
role. For example, in PowerShell:

```powershell
$env:ADMIN_EMAILS = "admin@example.com"
python -m uvicorn main:app --reload
```

Mechanics can view shared vehicles and their own vehicles, create or update vehicles available to
them, and add service records. They cannot delete vehicles or access another user's vehicles.
Admins can access and manage all vehicles.

In another terminal, start Angular:

```bash
npm start
```

Open `http://localhost:4200/`. Angular's development server forwards `/api` requests to FastAPI.

## Backend API

- `GET /api/health` — backend status
- `GET /api/cars` and `GET /api/cars/{id}` — list and view vehicles
- `POST /api/cars`, `PATCH /api/cars/{id}`, `DELETE /api/cars/{id}` — manage vehicles
- `POST /api/cars/{id}/service-records` — add a service record

Set `DATABASE_URL` to use a different SQLAlchemy database URL, or `CORS_ORIGINS` to configure
comma-separated browser origins.

Run backend tests from the project root:

```bash
python -m unittest discover -s backend
```

The Angular frontend can also be started independently with `npm start`, but vehicle data
requires the backend to be running.

## Architektúra

![Architektúra aplikácie CarOS: Angular, FastAPI a SQLite](public/images/architecture-diagram.svg)

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
