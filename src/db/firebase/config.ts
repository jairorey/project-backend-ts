import admin, { credential } from "firebase-admin";
import serviceAccount from "../firebase/serviceAccountKey.json";
interface ServiceAccount {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}

const firebaseConfig = {
  apiKey: "AIzaSyASThe5em5dZUA3Aur6L7UH8vDriE-1h_E",
  authDomain: "ia-ecommerce-6a442.firebaseapp.com",
  projectId: "ia-ecommerce-6a442",
  storageBucket: "ia-ecommerce-6a442.firebasestorage.app",
  messagingSenderId: "578865520121",
  appId: "1:578865520121:web:5a9dede45ff6f53fea3128",
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as ServiceAccount),
});

const db = admin.firestore();
const auth = admin.auth();

export { db, auth };
