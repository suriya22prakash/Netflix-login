# Netflix Login Demo

A Netflix-inspired login application built with React, Vite, Axios, and an Express backend. The login form validates empty fields, checks static credentials through the API, shows errors for invalid attempts, and redirects successful users to a dashboard.

## How It Works

1. The user enters an email and password in the React login form.
2. The frontend checks that both fields contain a value.
3. If a field is empty, the form displays `Please enter the details` and does not call the API.
4. If both fields are filled, Axios sends a `POST` request to the Express backend.
5. The backend compares the submitted values with its static mock credentials.
6. Valid credentials redirect to `/success`, the dashboard page.
7. Invalid credentials display `Invalid username or password`.
8. If the backend cannot be reached, the frontend displays `Unable to connect to the server`.

## Frontend

The frontend is a Vite React application. Its main responsibilities are:

- Render the Netflix-inspired responsive login screen.
- Store email and password input with React state.
- Validate empty fields before sending a request.
- Send login data with Axios.
- Navigate to the dashboard after a successful response.
- Display validation, authentication, and connection errors.

The frontend uses `VITE_API_URL` for the backend address. When this variable is not set, it uses `http://localhost:3001` for local development.

## Backend

The backend is an Express server with CORS and JSON body parsing enabled. It exposes `POST /login`, checks the submitted credentials against static values, and returns:

- `true` for valid credentials.
- `false` for invalid credentials.

This is a learning project. The credentials are stored in code and are not suitable for a real authentication system.

## Project Structure

```text
vite setup/
|-- backend/
|   |-- index.js
|   `-- package.json
`-- react-practice/
		|-- package.json
		`-- src/
				|-- components/
				|-- App.css
				`-- main.jsx
```

## Requirements

- Node.js 18 or newer
- npm

## Run Locally

Start the backend in one terminal:

```powershell
cd "C:\Users\ELCOT\Desktop\vite setup\backend"
npm install
npm start
```

Start the frontend in a second terminal:

```powershell
cd "C:\Users\ELCOT\Desktop\vite setup\react-practice"
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Test Credentials

```text
Email: suriyaprakash22092002@gmail.com
Password: 1234
```

The backend returns `true` for these credentials and `false` for other credentials. No database is used.

## Frontend Commands

```bash
npm run dev       # Start the development server
npm run build     # Create the production build
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Deployment

The frontend and backend can be stored in the same GitHub repository, but they should be deployed as separate services.

### Backend on Render or Railway

Deploy the `backend` folder as a Node.js web service:

```text
Root directory: backend
Build command: npm install
Start command: npm start
```

Copy the public backend URL after deployment, for example:

```text
https://your-backend.onrender.com
```

### Frontend on Vercel

Deploy the `react-practice` folder as a Vercel project:

```text
Root directory: react-practice
Build command: npm run build
Output directory: dist
```

Add this environment variable in the Vercel project settings, replacing the example URL with your real backend URL:

```text
VITE_API_URL=https://your-backend.onrender.com
```

The frontend uses `VITE_API_URL` in production and falls back to `http://localhost:3001` locally. Redeploy Vercel after adding or changing the environment variable.

## API

```text
POST /login
```

Request body:

```json
{
	"username": "your-email@example.com",
	"password": "your-password"
}
```

The API responds with `true` for valid credentials and `false` for invalid credentials.
