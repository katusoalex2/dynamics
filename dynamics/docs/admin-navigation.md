# Navigating to the Admin Dashboard

The Admin Dashboard is a protected area of the Luna Dynamics application, designed exclusively for authorized personnel to manage News, Careers, Newsletters, and Users.

## How to Access the Admin Area

The Admin Dashboard is located at the `/admin` route on your frontend. 

1. Ensure you are running the frontend application (`pnpm run dev`).
2. Open your web browser and navigate to:
   **`http://localhost:3000/admin`** (or your production domain + `/admin`).

### Authentication Guard

If you try to navigate to `/admin` without being logged in, or if you are logged in as a normal user (without admin privileges), the application will automatically intercept your request and redirect you to the `/auth/login` page.

## How to Make a User an Admin

Since the Admin Dashboard is protected, you must manually grant a user "Admin" privileges through the database. This prevents normal users from signing up and gaining access to sensitive controls.

Follow these steps:

1. **Register a User Account**: Go to the frontend application (`http://localhost:3000/auth/register`) and create a normal user account. Verify the email address using the OTP sent to your email.
2. **Open MongoDB Atlas**: Log into your MongoDB Atlas account (or your local MongoDB instance).
3. **Locate the User**: Navigate to your database -> `users` collection. Find the document corresponding to the account you just registered.
4. **Update the Flag**: Edit the document and change the `isAdmin` boolean field from `false` to `true`. Save the document.
5. **Log In**: Go back to the frontend (`http://localhost:3000/auth/login`) and log in with that account. 

Because your account is now flagged as an admin in the database, the system will automatically redirect you to the `/admin` dashboard upon successful login.

## Next.js API Routes (Serverless)

The backend is now completely integrated into the Next.js frontend using **App Router API Routes** (`app/api/...`). 

This means:
- You no longer need to run a separate Express server on a different port.
- The entire application (frontend + backend) can be deployed as a single, cohesive serverless unit to platforms like Vercel.
- API calls made from the frontend to `/api/...` are now relative and handled securely by the Next.js Edge/Node runtime.
