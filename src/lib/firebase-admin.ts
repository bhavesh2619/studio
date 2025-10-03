import "server-only";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore,FieldValue } from "firebase-admin/firestore";

const serviceKey = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!serviceKey) {
  throw new Error('The FIREBASE_SERVICE_ACCOUNT_KEY environment variable is not set.');
}

const firebaseConfig = {
  credential: cert(JSON.parse(serviceKey)),
};

if (!getApps().length) {
  initializeApp(firebaseConfig);
}

const db = getFirestore();

export async function addContactMessage(data: { name: string; email: string; message: string }) {
    const contactMessagesCollection = db.collection('contact_messages');
    await contactMessagesCollection.add({
        ...data,
        sentAt: FieldValue.serverTimestamp(),
    });
}
