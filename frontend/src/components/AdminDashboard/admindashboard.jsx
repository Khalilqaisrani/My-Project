import React, { useState } from "react";
import AddProducts from "../../components/AddProducts/Addproducts";
import AddCategory from "../AddCategory/addcategory";

const AdminDashboard = () => {
 
  const [activeTab, setActiveTab] = useState("addProduct");

  const renderContent = () => {
    if (activeTab === "addProduct") return <AddProducts />;
    if (activeTab === "addCategory") return <AddCategory />;
    if (activeTab === "productList") return <div className="text-center mt-10">Product List Component (Coming Soon)</div>;
    return <AddProducts />;
  };

  return (
    <div className="flex h-screen w-full bg-gray-100 overflow-hidden font-sans">
    
      <aside className="w-64 bg-white shadow-xl flex flex-col h-full border-r">
        <div className="p-6 text-xl font-bold border-b text-blue-600 tracking-tight">
          Admin Panel
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab("addProduct")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
              activeTab === "addProduct" ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Add Product
          </button>

          <button
            onClick={() => setActiveTab("addCategory")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
              activeTab === "addCategory" ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Add Category
          </button>

          <button
            onClick={() => setActiveTab("productList")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
              activeTab === "productList" ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Product List
          </button>
        </nav>
      </aside>

   
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        <header className="h-16 bg-white shadow-sm flex items-center px-8 justify-between border-b">
          <h1 className="text-xl font-semibold text-gray-800">
            {activeTab === "addProduct" ? "Product Management" : "Category Management"}
          </h1>
          <div className="text-sm text-gray-500">Welcome, Admin</div>
        </header>

    
        <main className="flex-1 overflow-hidden p-6 bg-gray-50 flex items-center justify-center">
          <div className="w-full h-full max-w-4xl overflow-hidden flex items-center justify-center">
             {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;