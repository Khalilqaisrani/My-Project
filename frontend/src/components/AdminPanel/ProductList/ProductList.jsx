import React, { useState, useEffect } from "react";
import { db, collection, onSnapshot, deleteDoc, doc, updateDoc } from "../../../firebase";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "products"), (snap) => {
      setProducts(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteDoc(doc(db, "products", id));
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "unsigned_preset"); 
      const res = await fetch("https://api.cloudinary.com/v1_1/dkjz9brjc/image/upload", {
        method: "POST", body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        setCurrentProduct({ ...currentProduct, image: data.secure_url });
      }
    } catch (err) {
      alert("Image upload failed!");
    } finally {
      setUploading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (uploading) return alert("Please wait for image to upload...");
    try {
      const productRef = doc(db, "products", currentProduct.id);
      await updateDoc(productRef, {
        title: currentProduct.title,
        description: currentProduct.description || "",
        price: Number(currentProduct.price),
        oldPrice: currentProduct.oldPrice ? Number(currentProduct.oldPrice) : null, 
        stars: Number(currentProduct.stars || currentProduct.rating), 
        image: currentProduct.image,
      });
      alert("Product Updated Successfully!");
      setIsEditModalOpen(false);
    } catch (err) {
      alert("Error updating product: " + err.message);
    }
  };

  return (
    <div className="animate-in fade-in duration-700 relative">
      
      {/* Edit Modal Adjusted to fit without scroll */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white w-full max-w-[440px] p-8 rounded-[2rem] shadow-2xl animate-in zoom-in-95 duration-300">
            <h2 className="text-xl font-black italic mb-1 tracking-tighter">Edit Product</h2>
            <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mb-6">Update inventory details</p>
            
            <form onSubmit={handleUpdate} className="space-y-3">
              <div className="flex items-center gap-4 mb-4 bg-gray-50 p-3 rounded-2xl">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-100 bg-white shrink-0">
                   <img src={currentProduct.image} className="w-full h-full object-cover" alt="product" />
                </div>
                <label className="cursor-pointer bg-black text-white px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all">
                  {uploading ? "..." : "Change Image"}
                  <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                </label>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Title</label>
                <input type="text" className="w-full mt-1 bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black"
                  value={currentProduct.title} 
                  onChange={(e) => setCurrentProduct({...currentProduct, title: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Description</label>
                <textarea className="w-full mt-1 bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black min-h-[70px] max-h-[100px] resize-none"
                  value={currentProduct.description || ""}
                  onChange={(e) => setCurrentProduct({...currentProduct, description: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Price ($)</label>
                  <input type="number" className="w-full mt-1 bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black font-bold"
                    value={currentProduct.price}
                    onChange={(e) => setCurrentProduct({...currentProduct, price: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase text-gray-400 ml-2">Old Price</label>
                  <input type="number" className="w-full mt-1 bg-gray-50 border-none rounded-xl p-3 text-sm outline-none focus:ring-1 focus:ring-black text-red-400"
                    value={currentProduct.oldPrice || ""}
                    onChange={(e) => setCurrentProduct({...currentProduct, oldPrice: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-bold text-[10px] uppercase">Cancel</button>
                <button type="submit" disabled={uploading} className="flex-1 py-3 bg-black text-white rounded-xl font-bold text-[10px] shadow-lg uppercase transition-all">
                   Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main List Section (Existing code continues) */}
      <div className="flex justify-between items-end mb-10 px-4">
        <div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight italic uppercase">Live Inventory</h2>
          <p className="text-gray-400 font-medium">Manage and monitor all your store products</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 font-bold text-gray-900">
          Total: {products.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-[2.8rem] border border-gray-50 shadow-sm hover:shadow-xl transition-all group">
            <div className="h-64 rounded-[2.2rem] overflow-hidden bg-gray-100 mb-6 relative">
              <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
            </div>
            
            <div className="px-2">
              <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">{item.title}</h3>
              <p className="text-gray-400 text-xs mb-4 line-clamp-2 h-8">
                {item.description || "No description available."}
              </p>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-gray-900">${item.price}</span>
                  {item.oldPrice && <span className="text-gray-400 line-through text-sm font-bold">${item.oldPrice}</span>}
                </div>
                <div className="flex text-yellow-400 text-sm">{"★".repeat(item.stars || item.rating || 5)}</div>
              </div>
              
              <div className="flex gap-3">
                <button onClick={() => { setCurrentProduct(item); setIsEditModalOpen(true); }} className="flex-1 py-4 bg-black text-white rounded-2xl font-bold text-xs hover:bg-gray-800 transition-all shadow-lg uppercase">Edit Details</button>
                <button onClick={() => deleteProduct(item.id)} className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all">🗑️</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;