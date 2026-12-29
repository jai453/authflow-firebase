
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCc2xm9ycwOc5qBOAU2p15YQqtc3pbco_0",
  authDomain: "fir-auth-learning-74d42.firebaseapp.com",
  projectId: "fir-auth-learning-74d42",
  storageBucket: "fir-auth-learning-74d42.firebasestorage.app",
  messagingSenderId: "600618684227",
  appId: "1:600618684227:web:4ea1c7669dee9e1854e9f6",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);
