# NewTurn

Next.js smartphone resale starter with Linen / Navy / Amber styling, Bootstrap CDN, MongoDB and a shared role-aware account login.

## Local setup

- Node.js 20.9+
- MongoDB Atlas or another MongoDB deployment
- Configure MONGODB_URI and AUTH_SECRET (at least 32 characters) in your own .env.local.
- Run npm install, then npm run dev.
- Never commit .env.local.

## Create the first administrator

Set MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD (at least 14 characters), and optionally ADMIN_NAME in your local terminal environment. Run npm run admin:create. The script hashes the password and creates or updates an administrator record. Public registration only creates customer accounts.

## Roles

The shared /account page signs in customers and administrators. The server reads the role from MongoDB and redirects to /dashboard or /admin. Admin pages and the admin overview API verify the signed HTTP-only session cookie.

## Scope

This is a visual and authentication foundation, not the complete phone-buyback operation. Catalogue CRUD, image uploads, valuation rules, application submission and status editing remain to be implemented and tested. Dashboard metrics come from MongoDB and are not fabricated.

Hosting environment variables remain under the user's control. The source code does not inspect or modify existing hosting environment variables.