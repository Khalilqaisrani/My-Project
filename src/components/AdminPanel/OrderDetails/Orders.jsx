import React, { useState, useEffect } from "react";
import { db } from "../../../firebase"; 
import { collection, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc } from "firebase/firestore";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe(); 
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateDoc(doc(db, "orders", id), { status });
  };

  const handleDelete = async (id) => {
    if(window.confirm("Delete this order?")) await deleteDoc(doc(db, "orders", id));
  };

  if (loading) return <div className="p-20 text-center animate-pulse font-bold">Loading Live Orders...</div>;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Customer Orders</h2>
        <span className="bg-black text-white px-4 py-1 rounded-full text-xs font-bold">{orders.length} Total</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Customer & Address</th>
              <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Items Ordered</th>
              <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Amount</th>
              <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Status</th>
              <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Date</th>
              <th className="px-6 py-4 text-[11px] font-black uppercase text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                
                  <div className="font-black text-gray-900 uppercase italic">
                    {order.customerDetails?.firstName} {order.customerDetails?.lastName}
                  </div>
                  <div className="text-[10px] text-gray-500">{order.customerDetails?.email || "No Email"}</div>
                  
              
                  <div className="text-[10px] text-blue-600 font-bold mt-1">
                    📍 {order.customerDetails?.address}, {order.customerDetails?.city}
                  </div>
                  <div className="text-[10px] text-gray-400 font-bold tracking-tighter italic">
                    📞 {order.customerDetails?.phone || "No Phone"}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="max-h-20 overflow-y-auto space-y-1">
                    {order.items?.map((item, i) => (
                      <div key={i} className="text-[10px] bg-gray-100 p-1 rounded font-bold">
                        {item.qty}x {item.title} ({item.size})
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 font-black text-sm text-gray-900">${order.totalAmount?.toFixed(2)}</td>
                <td className="px-6 py-4">
                   <select 
                      value={order.status} 
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`text-[10px] font-black p-1 rounded-lg border outline-none ${order.status === 'Delivered' ? 'text-green-600' : 'text-orange-600'}`}
                   >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                   </select>
                </td>
                <td className="px-6 py-4 text-[10px] font-bold text-gray-400">
                  {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : "Pending"}
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => handleDelete(order.id)} className="text-red-400 hover:text-red-600 transition-transform active:scale-90">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;