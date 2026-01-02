import { db } from './firebase'; 
import { collection, onSnapshot, query, orderBy, limit, doc } from 'firebase/firestore';
import { store } from './redux/store';

export const startFirebaseSync = () => {
  console.log("Firebase Sync Started...");

  // Path check: site_content collection aur home_page document
  const homeDocRef = doc(db, "site_content", "home_page");

  onSnapshot(homeDocRef, (docSnap) => {
    if (docSnap.exists()) {
      console.log("SUCCESS: Firebase Home Data Found!", docSnap.data());
      store.dispatch({ type: 'SET_HOME_DATA', payload: docSnap.data() });
    } else {
      console.error("ERROR: Document 'home_page' not found in 'site_content' collection. Please check Firebase path.");
    }
  }, (error) => {
    console.error("FIREBASE ERROR:", error.message);
  });

  // New Arrivals
  onSnapshot(collection(db, "products"), (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    store.dispatch({ type: 'SET_NEW_ARRIVALS', payload: data });
  });
};