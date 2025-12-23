import React, { useState } from "react";
import { db, collection, addDoc } from "./firebase";

const AddCategory = () => {
  const [name, setName] = useState("");
  const [type, setType] = useState("");

  // Predefined category types
  const categoryTypes = ["Electronics", "Clothing", "Books", "Home", "Beauty"];

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!name || !type) {
      alert("Both fields are required!");
      return;
    }

    try {
      await addDoc(collection(db, "categories"), {
        name,
        type,
        createdAt: new Date(),
      });
      alert("Category added successfully!");
      setName("");
      setType("");
    } catch (err) {
      console.error(err);
      alert("Error adding category");
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto h-full flex flex-col justify-center space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 text-center mb-4">
        Add Category
      </h2>
      <form onSubmit={handleAddCategory} className="space-y-4">
        {/* Category Name */}
        <input
          type="text"
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Category Type Dropdown */}
        <select
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Select Category Type</option>
          {categoryTypes.map((t, index) => (
            <option key={index} value={t}>
              {t}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700 w-full text-sm"
        >
          Add Category
        </button>
      </form>
    </div>
  );
};

export default AddCategory;
