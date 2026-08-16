# Luna Dynamics Backend API

## Tech Stack
- **Node.js + Express**
- **MongoDB + Mongoose**
- **Nodemailer** (with Gmail) for emails
- **JWT** for authentication
- **Google OAuth** for SSO

## Environment Variables
Create a `.env` file with the following placeholders filled in:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://...
JWT_SECRET=super_long_random_secret_string_here_change_in_production
JWT_EXPIRES_IN=7d
GMAIL_USER=placeholder@gmail.com
GMAIL_APP_PASSWORD=placeholder_app_password
GOOGLE_CLIENT_ID=placeholder_client_id.apps.googleusercontent.com
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000
```

## Running Locally
1. `pnpm install`
2. `pnpm dev`

## Deployment to Render
This backend includes a `render.yaml` file.
1. Create an account on [Render.com](https://render.com)
2. Connect your GitHub repository
3. Go to "Blueprints" in Render, click "New Blueprint Instance", select your repository.
4. Render will automatically read `render.yaml` and set up the Web Service.
5. Go to the newly created Web Service -> Environment -> and fill out all the environment variables.

## Making a User an Admin
To grant a user admin privileges so they can access the frontend Admin Dashboard:
1. Register normally via the frontend.
2. Go to your MongoDB Atlas dashboard -> Browse Collections -> Users.
3. Edit the user document and set `"isAdmin": true`.
