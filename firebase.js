
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD0Btls3rldMe5qpRLUaFIJS82Xot0bV0o",
    authDomain: "codespace-b7fad.firebaseapp.com",
    projectId: "codespace-b7fad",
    storageBucket: "codespace-b7fad.firebasestorage.app",
    messagingSenderId: "247655216298",
    appId: "1:247655216298:web:f658fea09e6a53946b4cd3",
    measurementId: "G-BXJ50B5Z99"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("CodeSpace Firebase connected!");
