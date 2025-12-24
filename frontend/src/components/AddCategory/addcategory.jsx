import React, { useState } from "react";
import { db, collection, addDoc } from "../../firebase";

const AddCategory = () => {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!name) return alert("Enter name");
    setLoading(true);
    try {
      await addDoc(collection(db, "categories"), { name, createdAt: new Date() });
      alert("Category Added!");
      setName("");
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-100">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">Create Category</h2>
      <form onSubmit={handleAddCategory} className="space-y-4">
        <input className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="Category Name" value={name} onChange={(e) => setName(e.target.value)} />
        <button disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
          {loading ? "Saving..." : "Save Category"}
        </button>
      </form>
    </div>
  );
};

export default AddCategory;