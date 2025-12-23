import React, { useState } from "react";
import { db, collection, addDoc } from "./firebase";

const AddCategory = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!name || !description) {
      alert("All fields are required!");
      return;
    }

    try {
      await addDoc(collection(db, "categories"), {
        name,
        description,
        createdAt: new Date(),
      });
      alert("Category added successfully!");
      setName("");
      setDescription("");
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
      <form
        onSubmit={handleAddCategory}
        className="space-y-4"
      >
        <input
          type="text"
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <textarea
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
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
