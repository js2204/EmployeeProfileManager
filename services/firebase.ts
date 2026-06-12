import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCIKBHV5_rRhVGAbHs6mxAIdq5abmPJL8I",
  authDomain: "employeeprofilemanager.firebaseapp.com",
  projectId: "employeeprofilemanager",
  storageBucket: "employeeprofilemanager.firebasestorage.app",
  messagingSenderId: "950216922789",
  appId: "1:950216922789:web:c96dad3fa75a814c71df4c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
