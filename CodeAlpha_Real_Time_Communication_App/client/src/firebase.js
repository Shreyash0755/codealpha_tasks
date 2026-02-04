import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAgvj_mCdron5_579TAXirJ5BRKcOAOj-4",
  authDomain: "syncboard-5838c.firebaseapp.com",
  projectId: "syncboard-5838c",
  storageBucket: "syncboard-5838c.firebasestorage.app",
  messagingSenderId: "260671142601",
  appId: "1:260671142601:web:b63542bcd73e47f529eb18"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
