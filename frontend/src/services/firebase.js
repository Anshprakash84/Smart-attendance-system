import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCB8mpnmygS8atrXb3oJ-wSI2dA2R8Vex8",
  authDomain: "smartattend-6b960.firebaseapp.com",
  projectId: "smartattend-6b960",
  storageBucket: "smartattend-6b960.appspot.com",
  messagingSenderId: "776945744231",
  appId: "1:776945744231:web:6f8f62a53f7bd0142097c2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();