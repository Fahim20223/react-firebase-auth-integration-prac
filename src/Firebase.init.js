//DANGER!!!!!!!!!!
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjQlcb20vVJjGyybKazn5y2BSYRvO5Xzc",
  authDomain: "auth-integration-prac.firebaseapp.com",
  projectId: "auth-integration-prac",
  storageBucket: "auth-integration-prac.firebasestorage.app",
  messagingSenderId: "1081621702419",
  appId: "1:1081621702419:web:8c1c4c0c5497bf127e9ce6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
