// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAsK5oD3-yTrE2zC8XH5vRCJNyz9NKXjMM",
  authDomain: "mindwell-auth.firebaseapp.com",
  projectId: "mindwell-auth",
  storageBucket: "mindwell-auth.appspot.com",
  messagingSenderId: "98229060403",
  appId: "1:98229060403:web:9d40a7860d22219a937446",
  measurementId: "G-SBRB36ZP05"
};
export const API_BASE = __DEV__ 
  ? 'http://10.0.2.2:5000' // Android emulator
  : 'http://your-production-url.com';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
export default app;