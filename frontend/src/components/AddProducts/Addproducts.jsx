import React, { useState, useEffect } from "react";
import { db, collection, addDoc, onSnapshot } from "./firebase";

const AddProducts = () => {
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [rating, setRating] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "categories"), (snap) => {
      setCategories(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!title || !price || !stock || !categoryId || !imageFile) return;

    try {
      const formData = new FormData();
      formData.append("file", imageFile);
      formData.append("upload_preset", "unsigned_preset");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dkjz9brjc/image/upload",
        { method: "POST", body: formData }
      );
      const data = await res.json();

      await addDoc(collection(db, "products"), {
        title,
        price: Number(price),
        stock: Number(stock),
        rating: Number(rating),
        categoryId,
        image: data.secure_url,
      });

      setTitle("");
      setPrice("");
      setStock("");
      setRating("");
      setCategoryId("");
      setImageFile(null);
      alert("Product added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  };

  return (
    <form
      onSubmit={handleAddProduct}
      className="w-full max-w-lg mx-auto h-full flex flex-col justify-center space-y-4"
      style={{ minHeight: "calc(100vh - 120px)" }} // Adjusts height dynamically
    >
      <h2 className="text-xl font-semibold text-gray-800 text-center mb-4">
        Add Product
      </h2>

      <input
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        type="number"
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />
      <input
        type="number"
        min="1"
        max="5"
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        placeholder="Rating (1-5)"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <select
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <input
        type="file"
        className="w-full border border-gray-300 rounded-lg p-2 text-sm"
        onChange={(e) => setImageFile(e.target.files[0])}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 w-full text-sm"
      >
        Add Product
      </button>
    </form>
  );
};

export default AddProducts;
