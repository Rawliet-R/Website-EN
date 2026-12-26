// config/firebase.js
// Firebase initialisation for the Rawliet.EN landing page.
// Used for:
// - Firestore: the public download counter (downloadStats/<app id>), doc "mnn-en" for this site
// - Analytics: visitor tracking and download events (page_view, download_click)
//
// IMPORTANT — Firestore Security Rules:
// The counter is public (no login), so restrict the rules in the Firebase Console.
// Example base rules (Firestore > Rules):
//
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /reviews/{reviewId} {
//       allow read: if true;
//       allow create: if request.resource.data.name is string
//                     && request.resource.data.name.size() > 0
//                     && request.resource.data.name.size() < 60
//                     && request.resource.data.quote is string
//                     && request.resource.data.quote.size() > 0
//                     && request.resource.data.quote.size() < 500
//                     && request.resource.data.rating is int
//                     && request.resource.data.rating >= 1
//                     && request.resource.data.rating <= 5;
//       allow update, delete: if false;
//     }
//
//     // Click counter per platform (android/windows/ios) per app.
//     // Public can read and write, but only these 3 fields (numbers >= 0), no deletes.
//     match /downloadStats/{appId} {
//       allow read: if true;
//       allow create, update: if request.resource.data.keys().hasOnly(['android', 'windows', 'ios'])
//         && (!('android' in request.resource.data) || (request.resource.data.android is int && request.resource.data.android >= 0))
//         && (!('windows' in request.resource.data) || (request.resource.data.windows is int && request.resource.data.windows >= 0))
//         && (!('ios' in request.resource.data) || (request.resource.data.ios is int && request.resource.data.ios >= 0));
//       allow delete: if false;
//     }
//   }
// }

import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported, logEvent as fbLogEvent } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB1FB7V7VF3hfeNyHBqmFRVAIHG6R8H6Ag",
  authDomain: "website-rawliet-id.firebaseapp.com",
  projectId: "website-rawliet-id",
  storageBucket: "website-rawliet-id.firebasestorage.app",
  messagingSenderId: "839625350289",
  appId: "1:839625350289:web:77a35739a0d2aef64af330",
  measurementId: "G-XPRH844SVN"
};

// Hindari re-init saat hot reload / multiple import.
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Analytics hanya boleh diinisialisasi di browser (butuh window/IndexedDB),
// jadi di-lazy-load dan di-cache supaya nggak re-init tiap panggil.
let analyticsInstance = null;
let analyticsPromise = null;

function getAnalyticsInstance() {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (analyticsInstance) return Promise.resolve(analyticsInstance);
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((ok) => {
        if (!ok) return null;
        analyticsInstance = getAnalytics(app);
        return analyticsInstance;
      })
      .catch(() => null);
  }
  return analyticsPromise;
}

// Helper aman dipanggil dari mana saja (client component) — kalau Analytics
// nggak didukung (misal browser lama / private mode tertentu), diam-diam no-op.
export function logEvent(eventName, params = {}) {
  getAnalyticsInstance().then((analytics) => {
    if (analytics) fbLogEvent(analytics, eventName, params);
  });
}
