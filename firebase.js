```javascript
// Firebase SDK Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyDiyDWBsbl0iYGDMaiMkOaL7hQjH15g2po",
    authDomain: "codewithrudra-4b397.firebaseapp.com",
    projectId: "codewithrudra-4b397",
    storageBucket: "codewithrudra-4b397.firebasestorage.app",
    messagingSenderId: "561749847492",
    appId: "1:561749847492:web:bad671edc1bc1f7d7bc891",
    measurementId: "G-EE6V8MPLV8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

console.log("Firebase Connected Successfully!");
```