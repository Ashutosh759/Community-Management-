// firebase.js
// Import the functions you need from the SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAVH5UY6KimP_1UXTnCmMrlFVbqwTWYdSk",
    authDomain: "community-management-6e837.firebaseapp.com",
    projectId: "community-management-6e837",
    storageBucket: "community-management-6e837.firebasestorage.app",
    messagingSenderId: "828140800621",
    appId: "1:828140800621:web:812170b415d466c9e4cd64",
    measurementId: "G-VTY6CLZF65"
    };
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

// ✅ Export the variables you want to use
export { auth, database };
