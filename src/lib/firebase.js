// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2i5GsLONm1EypPYty2be3PGx-jKOFVTA",
  authDomain: "yourtube-4bac6.firebaseapp.com",
  projectId: "yourtube-4bac6",
  storageBucket: "yourtube-4bac6.firebasestorage.app",
  messagingSenderId: "1071163364983",
  appId: "1:1071163364983:web:067a10b34378a2c2ba9872"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider()
export { auth, provider }