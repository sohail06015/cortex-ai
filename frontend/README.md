# Cortex AI frontend

## Local development

1. Copy `.env.example` to `.env`. If `.env` already exists, update its values instead of overwriting other local settings.
2. Set `VITE_FIREBASE_API_KEY` to a new Firebase web API key. Restrict it in Google Cloud Console to the APIs and website referrers this app needs; do not reuse a key that has been exposed.
3. Set `VITE_SERVER_URL` to the backend API origin and `VITE_RAZORPAY_KEY` to the Razorpay public key, if billing is enabled.
4. Install dependencies and start Vite:

   ```sh
   npm install
   npm run dev
   ```

## Production deployment

Configure these variables in the frontend host's build environment before building:

| Variable | Purpose |
| --- | --- |
| `VITE_FIREBASE_API_KEY` | Firebase web app API key |
| `VITE_SERVER_URL` | Backend API origin |
| `VITE_RAZORPAY_KEY` | Razorpay public key (if billing is enabled) |

Vite embeds `VITE_*` values into the browser bundle. They are public to users of the deployed app, so never put backend credentials or other server secrets in these variables. Keep real `.env` files out of Git; `.env.example` contains placeholders only.

Run `npm run build` to create the production bundle in `dist/`.
