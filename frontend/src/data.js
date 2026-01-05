import { db } from './firebase'; 
import { collection, onSnapshot, query, orderBy, doc } from 'firebase/firestore';
import { store } from './redux/store';

export const startFirebaseSync = () => {
  console.log("Firebase Sync Started...");
  onSnapshot(doc(db, "site_content", "home_page"), (docSnap) => {
    if (docSnap.exists()) {
      store.dispatch({ type: 'SET_HOME_DATA', payload: docSnap.data() });
    }
  });

  const productsQuery = query(collection(db, "products"), orderBy("createdAt", "desc"));
  
  onSnapshot(productsQuery, (snapshot) => {
    const allProducts = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        name: data.title || data.name || "No Title",
        img: data.image || data.img || data.imageUrl,
        price: data.price || 0
      };
    });

    console.log("Products fetched from Firebase:", allProducts.length);
    store.dispatch({ type: 'SET_NEW_ARRIVALS', payload: allProducts });
    const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
    store.dispatch({ type: 'SET_TOP_SELLING', payload: shuffled });
  });

  const reviewsQuery = query(collection(db, "reviews"), orderBy("createdAt", "desc"));

  onSnapshot(reviewsQuery, (snapshot) => {
    const allReviews = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        name: data.name || "Anonymous",
        comment: data.comment || "No comment", 
        rating: data.rating || 5
      };
    });

    console.log("Reviews fetched from Firebase:", allReviews.length);
    store.dispatch({ type: 'SET_REVIEWS', payload: allReviews });
  });
};