import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBO33EFQlWnUPwZd3-9iLpZAmvKK0fc6KY",
  authDomain: "wohhchat.firebaseapp.com",
  projectId: "wohhchat",
  storageBucket: "wohhchat.firebasestorage.app",
  messagingSenderId: "1026865597668",
  appId: "1:1026865597668:web:669c4843a3839fdfe1f0f1",
  measurementId: "G-GWSNMSZMZ2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
