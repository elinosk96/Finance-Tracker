// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, getDoc, addDoc, updateDoc, doc, query, orderBy, limit } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: "",
    measurementId: ""
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

// Functions for fetching data from Firebase
export const getTotalAmount = async () => {
  const snapshot = await getDocs(collection(db, "receipts"));
  return snapshot.docs.reduce((sum, doc) => sum + parseFloat(doc.data().total), 0);
};

export const getRecentTransactions = async () => {
  const q = query(collection(db, "receipts"), orderBy("date", "desc"), limit(5));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data());
};

export const addReceipt = async (receipt) => {
  try {
    await addDoc(collection(db, "receipts"), receipt);
    console.log('Receipt added successfully!');
  } catch (error) {
    console.error('Error adding receipt:', error);
  }
};

export const getReceipts = async () => {
    const receiptsCollection = collection(db, 'receipts');
    const snapshot = await getDocs(receiptsCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// Add Item to a Specific Receipt
export const addItemToReceipt = async (receiptId, item) => {
    const receiptRef = doc(db, 'receipts', receiptId);

    // First, fetch the existing receipt to ensure we get the latest data
    const receiptDoc = await getDoc(receiptRef);
    if (receiptDoc.exists()) {
        const receipt = receiptDoc.data();
        // Update the items array by adding the new item
        await updateDoc(receiptRef, {
            items: [...receipt.items, item],
        });
    } else {
        console.log('No such document!');
    }
};