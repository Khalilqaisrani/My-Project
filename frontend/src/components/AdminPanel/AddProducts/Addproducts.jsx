import React, { useState, useEffect } from "react";
import { db, collection, addDoc, onSnapshot } from "../../../firebase";

const AddProducts = () => {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(""); 
  const [oldPrice, setOldPrice] = useState(""); 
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
        title, description,
        price: Number(price), 
        oldPrice: oldPrice ? Number(oldPrice) : null, 
        stock: Number(stock), 
        stars: Number(rating),
        categoryId, 
        image: data.secure_url,
        createdAt: new Date()
      });

      alert("Product Added!");
      setTitle(""); setDescription(""); setPrice(""); setOldPrice(""); 
      setStock(""); setRating(5); setCategoryId(""); setImageFile(null); 
      setResetKey(Date.now());
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    
    <div className="bg-white p-5 md:p-6 rounded-[2rem] shadow-sm border border-gray-100 w-full max-w-lg mx-auto overflow-hidden max-h-[90vh] flex flex-col justify-center">
      <div className="text-center mb-4">
        <h2 className="text-xl font-black italic tracking-tighter uppercase text-gray-800">Add Product</h2>
        <p className="text-gray-400 text-[8px] font-bold uppercase tracking-[0.2em]">New Inventory Entry</p>
      </div>
      
      <form onSubmit={handleAddProduct} className="space-y-3">
        
        <input className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-black" placeholder="Product Title" value={title} onChange={(e) => setTitle(e.target.value)} />

        
        <textarea 
          className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-black resize-none" 
          placeholder="Product Details" 
          rows="2"
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
        />

        
        <div className="grid grid-cols-2 gap-2">
          <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-black font-bold" placeholder="Sale Price ($)" value={price} onChange={(e) => setPrice(e.target.value)} />
          <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-black text-red-400" placeholder="Old Price ($)" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} />
        </div>

        
        <div className="grid grid-cols-2 gap-2">
          <input type="number" className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-black" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} />
          <select className="w-full bg-gray-50 border-none rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-black" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

       
        <div className="grid grid-cols-2 gap-2 items-center bg-gray-50/50 p-1.5 rounded-xl border border-gray-50">
          <div className="flex justify-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} onClick={() => setRating(star)} className={`cursor-pointer text-lg ${star <= rating ? "text-yellow-400" : "text-gray-200"}`}>★</span>
            ))}
          </div>
          <label className="flex items-center justify-center h-9 bg-white border border-gray-100 rounded-lg text-[9px] text-gray-400 cursor-pointer shadow-sm">
            <span className="truncate px-2">{imageFile ? imageFile.name : "Add Image"}</span>
            <input key={resetKey} type="file" className="hidden" onChange={(e) => setImageFile(e.target.files[0])} accept="image/*" />
          </label>
        </div>

        <button disabled={loading} className="w-full bg-black text-white py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-gray-800 transition-all mt-2">
          {loading ? "SAVING..." : "CONFIRM PRODUCT"}
        </button>
      </form>
    </div>
  );
};

export default AddProducts;