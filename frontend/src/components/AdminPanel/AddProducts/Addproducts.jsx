import React, { useState, useEffect } from "react";
import { db, collection, addDoc, onSnapshot } from "../../../firebase";

const AddProducts = () => {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [rating, setRating] = useState(5); 
  const [categoryId, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      setCategories(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!title || !price || !stock || !categoryId || !imageFile) return alert("Please fill all fields!");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", imageFile);
      formData.append("upload_preset", "unsigned_preset"); 
      const res = await fetch("https://api.cloudinary.com/v1_1/dkjz9brjc/image/upload", { method: "POST", body: formData });
      const data = await res.json();

      await addDoc(collection(db, "products"), {
        title, 
        price: Number(price), 
        stock: Number(stock), 
        stars: Number(rating),
        categoryId, 
        image: data.secure_url,
      });

      alert("Product Added!");
      setTitle(""); setPrice(""); setStock(""); setRating(5); setCategoryId(""); setImageFile(null);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 w-full max-w-lg mx-auto overflow-hidden">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-black italic tracking-tighter uppercase">Add Product</h2>
        <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">New Inventory Item</p>
      </div>
      
      <form onSubmit={handleAddProduct} className="space-y-3">
       
        <input className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black transition-all" placeholder="Product Title" value={title} onChange={(e) => setTitle(e.target.value)} />

        <div className="grid grid-cols-2 gap-3">
          <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black" placeholder="Price ($)" value={price} onChange={(e) => setPrice(e.target.value)} />
          <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-3 items-center">
          <select className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={`cursor-pointer text-xl transition-transform active:scale-125 ${star <= rating ? "text-yellow-400" : "text-gray-200"}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>

      
        <div className="relative">
          <label className="flex items-center justify-between w-full bg-gray-50 border-none rounded-xl p-3 text-xs text-gray-400 cursor-pointer hover:bg-gray-100 transition-all">
            <span>{imageFile ? imageFile.name : "Select Product Image"}</span>
            <span className="text-lg">📷</span>
            <input type="file" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} accept="image/*" />
          </label>
        </div>

        <button disabled={loading} className="w-full bg-black text-white py-4 rounded-xl font-bold text-xs shadow-lg hover:bg-gray-900 active:scale-95 transition-all mt-2 disabled:bg-gray-300">
          {loading ? "PROCESSING..." : "CONFIRM & ADD"}
        </button>
      </form>
    </div>
  );
};

export default AddProducts;