import React, { useState } from 'react';
import { 
  User, Package, MapPin, CreditCard, 
  Settings, LogOut, ChevronRight, Edit2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: <User size={20} /> },
    { id: 'orders', label: 'My Orders', icon: <Package size={20} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={20} /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="bg-[#F2F0F1] min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-10">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-gray-400 text-xs mb-8">
          <Link to="/" className="hover:text-black">Home</Link>
          <ChevronRight size={14} />
          <span className="text-black font-medium">My Account</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="w-full lg:w-1/4">
            <div className="bg-white rounded-[32px] p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-white text-xl font-bold">
                  JD
                </div>
                <div>
                  <h2 className="font-bold text-lg">John Doe</h2>
                  <p className="text-gray-400 text-xs italic">Member since 2023</p>
                </div>
              </div>

              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
                      activeTab === item.id 
                      ? 'bg-black text-white' 
                      : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
                <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-medium text-sm mt-4">
                  <LogOut size={20} />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
            <div className="bg-white rounded-[32px] p-8 md:p-10 shadow-sm min-h-[500px]">
              {activeTab === 'profile' && (
                <div className="animate-in fade-in duration-500">
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight">Personal Information</h3>
                    <button className="flex items-center gap-2 text-sm font-bold border px-4 py-2 rounded-full hover:bg-gray-50">
                      <Edit2 size={14} /> Edit
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-gray-400 uppercase">First Name</p>
                      <p className="font-medium text-gray-900 border-b pb-2">John</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-gray-400 uppercase">Last Name</p>
                      <p className="font-medium text-gray-900 border-b pb-2">Doe</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-gray-400 uppercase">Email Address</p>
                      <p className="font-medium text-gray-900 border-b pb-2">john.doe@example.com</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-gray-400 uppercase">Phone Number</p>
                      <p className="font-medium text-gray-900 border-b pb-2">+1 (555) 000-0000</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="animate-in fade-in duration-500">
                  <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-tight mb-8">Order History</h3>
                  <div className="border rounded-2xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="px-6 py-4 font-bold">Order ID</th>
                          <th className="px-6 py-4 font-bold">Date</th>
                          <th className="px-6 py-4 font-bold">Status</th>
                          <th className="px-6 py-4 font-bold text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        <tr>
                          <td className="px-6 py-4 font-medium">#SCO-92841</td>
                          <td className="px-6 py-4 text-gray-500">Oct 12, 2023</td>
                          <td className="px-6 py-4">
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Delivered</span>
                          </td>
                          <td className="px-6 py-4 text-right font-bold">$245.00</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 font-medium">#SCO-81722</td>
                          <td className="px-6 py-4 text-gray-500">Sep 28, 2023</td>
                          <td className="px-6 py-4">
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">Processing</span>
                          </td>
                          <td className="px-6 py-4 text-right font-bold">$120.50</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Add more conditions for other tabs (addresses, payments, etc.) */}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Account;
