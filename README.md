# NWSSU Apps
> Official App Portal — Northwest Samar State University  
> College of Computing and Information Sciences

A central download page for all NWSSU student and faculty mobile applications.

---

## Adding a New App

Open `src/data/apps.js` and add a new object to the `APPS` array:

```js
{
  id: 'your-app-id',
  name: 'Your App Name',
  tagline: 'One-line description',
  description: 'A few sentences about what the app does.',
  icon: '📱',
  college: 'CICS',
  year: '2027',
  version: 'v1.0.0',
  tags: ['Tag 1', 'Tag 2'],
  status: 'available', // 'available' | 'beta' | 'coming-soon'
  downloads: {
    android: '/downloads/your-app.apk',
    ios: null,
  },
  color: '#2A5C9E',
},
```

Then upload the APK/IPA to Netlify under `public/downloads/`.

---

## Setup

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
```

## Deploy

Connected to Netlify — pushes to `main` auto-deploy.

---

*Northwest Samar State University · CICS*
