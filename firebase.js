import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// 1) Firebase-Projekt erstellen
// 2) Realtime Database aktivieren
// 3) Web-App-Konfiguration hier einfügen
// 4) Die Datei kann direkt committed werden, wenn die Datenbankregeln korrekt gesetzt sind.
export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://PASTE_YOUR_PROJECT-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "PASTE_YOUR_PROJECT",
  storageBucket: "PASTE_YOUR_PROJECT.appspot.com",
  messagingSenderId: "PASTE_YOUR_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith('PASTE_');
export const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const db = isFirebaseConfigured ? getDatabase(app) : null;
