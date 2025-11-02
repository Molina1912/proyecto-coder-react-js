import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCpF919JNEa4uEqcq_XTwGpsUPe5SfIrFE",
  authDomain: "e-commerce-react-coder-87ebc.firebaseapp.com",
  projectId: "e-commerce-react-coder-87ebc",
  storageBucket: "e-commerce-react-coder-87ebc.firebasestorage.app",
  messagingSenderId: "875608624187",
  appId: "1:875608624187:web:c770b544c445c208c6e01e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);