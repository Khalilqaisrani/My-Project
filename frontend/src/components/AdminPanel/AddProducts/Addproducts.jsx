import React, { useState, useEffect } from "react";
import { db, collection, addDoc, onSnapshot } from "../../../firebase";

const AddProducts = () => {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(""); // Yeh actual price hogi (e.g. 80)
  const [oldPrice, setOldPrice] = useState(""); // Yeh cut wali price hogi (e.g. 100)
  const [stock, setStock] = useState("");
  const [rating, setRating] = useState(5); 
  const [categoryId, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [resetKey, setResetKey] = useState(Date.now());

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      setCategories(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!title || !price || !categoryId || !imageFile) return alert("Please fill important fields!");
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
        oldPrice: oldPrice ? Number(oldPrice) : null, // Agar old price likhi hai toh save hogi
        stock: Number(stock), 
        stars: Number(rating),
        categoryId, 
        image: data.secure_url,
        createdAt: new Date()
      });

      alert("Product Added!");
      // Reset all fields
      setTitle(""); setPrice(""); setOldPrice(""); setStock(""); setRating(5); 
      setCategoryId(""); setImageFile(null); setResetKey(Date.now());
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 w-full max-w-lg mx-auto overflow-hidden">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-black italic tracking-tighter uppercase text-gray-800">Add Product</h2>
        <p className="text-gray-400 text-[9px] font-bold uppercase tracking-[0.2em]">Inventory Management</p>
      </div>
      
      <form onSubmit={handleAddProduct} className="space-y-4">
        {/* Title */}
        <input className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black transition-all" placeholder="Product Title" value={title} onChange={(e) => setTitle(e.target.value)} />

        {/* Pricing Section */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[8px] font-black uppercase text-gray-400 ml-2 tracking-widest">Sale Price</label>
            <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black" placeholder="Now ($80)" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-[8px] font-black uppercase text-gray-400 ml-2 tracking-widest">Original Price (Cut)</label>
            <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black text-red-400" placeholder="Was ($100)" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black" placeholder="Stock Quantity" value={stock} onChange={(e) => setStock(e.target.value)} />
          <select className="w-full bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Select Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        {/* Rating & Image Row */}
        <div className="grid grid-cols-2 gap-3 items-center bg-gray-50/50 p-2 rounded-2xl border border-gray-50">
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} onClick={() => setRating(star)} className={`cursor-pointer text-xl transition-transform active:scale-125 ${star <= rating ? "text-yellow-400" : "text-gray-200"}`}>★</span>
            ))}
          </div>
          <label className="flex items-center justify-center gap-2 w-full bg-white border border-gray-100 rounded-xl p-2 text-[10px] text-gray-400 cursor-pointer shadow-sm">
            <span className="truncate w-20 text-center">{imageFile ? imageFile.name : "Add Image"}</span>
            <input key={resetKey} type="file" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} accept="image/*" />
          </label>
        </div>

        <button disabled={loading} className="w-full bg-black text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl hover:bg-gray-800 active:scale-95 transition-all mt-4">
          {loading ? "SAVING TO DATABASE..." : "CONFIRM & ADD PRODUCT"}
        </button>
      </form>
    </div>
  );
};

export default AddProducts;