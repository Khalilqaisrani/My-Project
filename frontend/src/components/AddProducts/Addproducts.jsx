import React, { useState, useEffect } from "react";
import { db, collection, addDoc, onSnapshot } from "../../firebase";

const AddProducts = () => {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [rating, setRating] = useState("");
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
    if (!title || !price || !stock || !categoryId || !imageFile) return alert("Fill all fields");
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", imageFile);
      formData.append("upload_preset", "unsigned_preset");
      const res = await fetch("https://api.cloudinary.com/v1_1/dkjz9brjc/image/upload", { method: "POST", body: formData });
      const data = await res.json();

      await addDoc(collection(db, "products"), {
        title, price: Number(price), stock: Number(stock), rating: Number(rating),
        categoryId, image: data.secure_url,
      });
      alert("Product Added!");
      setTitle(""); setPrice(""); setStock(""); setRating(""); setCategoryId(""); setImageFile(null);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg border border-gray-100">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">Add New Product</h2>
      <form onSubmit={handleAddProduct} className="space-y-4">
        <input className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="flex gap-4">
          <input type="number" className="w-1/2 border p-3 rounded-xl outline-none" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
          <input type="number" className="w-1/2 border p-3 rounded-xl outline-none" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} />
        </div>
        <div className="flex gap-4">
          <input type="number" max="5" className="w-1/2 border p-3 rounded-xl outline-none" placeholder="Rating" value={rating} onChange={(e) => setRating(e.target.value)} />
          <select className="w-1/2 border p-3 rounded-xl outline-none" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">Category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <input type="file" className="w-full border p-2 rounded-xl text-sm" onChange={(e) => setImageFile(e.target.files[0])} />
        <button disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProducts;