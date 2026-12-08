# Mohak Gadge — Portfolio

Personal portfolio for Mohak Gadge, a Software Engineer II at Microsoft. The site presents current experience, technical skills, selected projects, publication work, and contact links.

## Tech stack

- React 17 with Create React App
- Firebase Firestore for contact submissions
- EmailJS for contact notifications
- Firebase Hosting for deployment

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

The project currently uses a compatibility flag for the legacy CRA/Webpack toolchain on newer Node versions. A future modernization pass can migrate the app to Vite and remove that compatibility layer.

## Environment variables

Create a `.env.local` file for local contact-form development. Do not commit it.

```env
REACT_APP_FIREBASE_API_KEY=your-firebase-api-key
REACT_APP_FIREBASE_DATABASE_URL=your-firebase-database-url
REACT_APP_FIREBASE_SENDER_ID=your-firebase-sender-id
REACT_APP_FIREBASE_APP_ID=your-firebase-app-id
REACT_APP_FIREBASE_MEASUREMENT_ID=your-firebase-measurement-id
REACT_APP_EMAILJS_SERVICE_ID=your-emailjs-service-id
REACT_APP_EMAILJS_TEMPLATE_ID=your-emailjs-template-id
REACT_APP_EMAILJS_USER_ID=your-emailjs-public-key
```

Only variables prefixed with `REACT_APP_` are exposed by Create React App. Firebase web configuration values are not server secrets, but Firestore security rules must still protect the database.

## Production build

```bash
npm run build
```

## Deployment

Firebase Hosting is already configured in [`firebase.json`](./firebase.json) and targets the `mohak-gadge` Firebase project:

```bash
firebase login
firebase use mohak-gadge
npm run build
firebase deploy --only hosting
```

GitHub should remain the source-control and CI/CD home. Firebase Hosting is the better production host for this app because the repository already uses Firebase services and needs SPA rewrites; GitHub Pages can be considered later for a static-only version.

## Validation

```bash
npm run build
git diff --check
```
