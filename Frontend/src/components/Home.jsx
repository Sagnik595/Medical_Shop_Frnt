import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, onSnapshot, setDoc } from 'firebase/firestore';
import Payment from './Payment';

// ✅ Replace with your Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Mock product data
const mockProducts = [
  { id: 1, name: 'Paracetamol', description: 'Pain and fever relief.', price: 5.99, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=Paracetamol' },
  { id: 2, name: 'Cough Syrup', description: 'Soothes sore throats and coughs.', price: 12.50, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=Cough+Syrup' },
  { id: 3, name: 'Vitamin C', description: 'Boosts immune system health.', price: 8.75, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=Vitamin+C' },
  { id: 4, name: 'Hand Sanitizer', description: 'Kills 99.9% of germs instantly.', price: 4.50, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=Hand+Sanitizer' },

    { id: 5, name: 'First Aid Kit', description: 'Complete kit for basic medical emergencies.', price: 25.00, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=First+Aid+Kit' },

    { id: 6, name: 'Digital Thermometer', description: 'Accurate and fast temperature readings.', price: 15.99, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=Thermometer' },

    { id: 7, name: 'Blood Pressure Monitor', description: 'Track your blood pressure at home.', price: 49.99, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=BP+Monitor' },

    { id: 8, name: 'Face Mask (Pack of 50)', description: 'Protective disposable masks.', price: 10.00, imageUrl: 'https://placehold.co/400x400/bbf7d0/16a34a?text=Face+Mask+50pcs' },

];

// Simple icons
const ShoppingCartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6.5"/></svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
);

const App = () => {
  const [db, setDb] = useState(null);
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState('shop'); // ✅ control navigation
  const [amountSum,setSum] = useState(0)

  // ✅ Initialize Firebase
  useEffect(() => {
    const app = initializeApp(firebaseConfig);
    const firestoreDb = getFirestore(app);
    const auth = getAuth(app);
    setDb(firestoreDb);

    const signIn = async () => {
      try {
        await signInAnonymously(auth);
      } catch (error) {
        console.error("Auth error:", error);
      }
    };
    signIn();

    onAuthStateChanged(auth, (authUser) => {
      setUser(authUser || null);
    });
  }, []);

  // ✅ Sync cart with Firestore
  useEffect(() => {
    if (db && user) {
      const userDocRef = doc(db, `users/${user.uid}/data/cart`);
      const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
        if (docSnap.exists()) {
          try {
            setCart(JSON.parse(docSnap.data().cart || "[]"));
          } catch {
            setCart([]);
          }
        }
      });
      return () => unsubscribe();
    }
  }, [db, user]);

  const saveCartToFirestore = async (newCart) => {
    if (!db || !user) return;
    const userDocRef = doc(db, `users/${user.uid}/data/cart`);
    await setDoc(userDocRef, { cart: JSON.stringify(newCart) }, { merge: true });
  };

  const addToCart = (product) => {
    setSum(amountSum + product.price)
    const existing = cart.find(item => item.id === product.id);
    const newCart = existing
      ? cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...cart, { ...product, quantity: 1 }];
    setCart(newCart);
    saveCartToFirestore(newCart);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    saveCartToFirestore(newCart);
  };

  // ✅ Navigation: Shop or Payment
  if (currentPage === 'payment') {
    return <Payment sum={amountSum} cart={cart} goBack={() => setCurrentPage('shop')} />;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Medico</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {mockProducts.map(product => (
          <div key={product.id} className="border p-4 rounded-xl shadow hover:shadow-lg transition">
            <img src={product.imageUrl} alt={product.name} className="w-full h-40 object-cover rounded-lg mb-4"/>
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-emerald-600 font-bold mt-2">Rs.{product.price.toFixed(2)}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-4 flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              <ShoppingCartIcon /> <span className="ml-2">Add to Cart</span>
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cart.map(item => (
              <li key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                <div>
                  {item.name} (x{item.quantity})
                </div>
                <div className="flex items-center space-x-3">
                  <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                    <TrashIcon />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <button
              onClick={() => setCurrentPage('payment')}
              className="w-full py-3 bg-purple-600 text-white rounded-lg text-lg font-semibold hover:bg-purple-700"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
