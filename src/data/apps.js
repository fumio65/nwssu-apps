/**
 * NWSSU App Registry
 * 
 * To add a new app, copy the object below and fill in the details.
 * Upload the APK/IPA to /public/downloads/ and update the download paths.
 */

export const APPS = [
  {
    id: 'campusfind',
    name: 'CampusFind',
    tagline: 'Lost & Found for NWSSU students',
    description:
      'Lost something on campus? CampusFind lets students report and recover lost items — faster and more reliable than posting on Facebook groups.',
    icon: '🔍',
    college: 'CICS',
    year: '2027',
    version: 'v0.1.0',
    tags: ['Lost & Found', 'Campus Life', 'Offline-ready'],
    status: 'available', // 'available' | 'coming-soon' | 'beta'
    downloads: {
      android: '/downloads/campusfind.apk',
      ios: null, // set to '/downloads/campusfind.ipa' when ready
    },
    color: '#1B5C54',
  },

  // ── Template for future apps ──────────────────────────────────
  // {
  //   id: 'your-app-id',
  //   name: 'Your App Name',
  //   tagline: 'One-line description',
  //   description: 'A few sentences about what the app does.',
  //   icon: '📱',
  //   college: 'CICS',
  //   year: '2027',
  //   version: 'v1.0.0',
  //   tags: ['Tag 1', 'Tag 2'],
  //   status: 'coming-soon',
  //   downloads: {
  //     android: '/downloads/your-app.apk',
  //     ios: null,
  //   },
  //   color: '#2A5C9E',
  // },
]
