import React, { useState } from "react";
import { auth, db } from "../../firebase";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetEmail, setResetEmail] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        dispatch({ type: "SET_USER", payload: userData });
        if (userData.role === "admin") navigate("/dashboard");
        else navigate("/");
      }
    } catch (err) {
      alert("Login Error: " + err.message);
    } finally { setLoading(false); }
  };

  
  const handlePasswordReset = async (e) => {
    e.preventDefault();
    if (!resetEmail) return alert("Please enter your email");
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      alert("Password reset link sent to your email!");
      setShowModal(false); 
      setResetEmail("");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] flex items-center justify-center p-4 font-sans relative">
      
      
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-[380px] p-8 rounded-[2.5rem] shadow-2xl scale-in-center">
            <h2 className="text-xl font-black italic mb-2">Reset Password</h2>
            <p className="text-gray-400 text-[11px] font-bold uppercase mb-6 tracking-wider">Enter your email to receive a link</p>
            
            <form onSubmit={handlePasswordReset} className="space-y-4">
              <input 
                type="email" 
                className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
                placeholder="Enter your email..."
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
              />
              <div className="flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-gray-100 text-gray-500 rounded-xl font-bold text-xs hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 bg-black text-white rounded-xl font-bold text-xs shadow-lg hover:scale-[1.02] active:scale-95 transition-all"
                >
                  Send Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      
      <div className="bg-white w-full max-w-[400px] p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
        <h1 className="text-3xl font-black text-center tracking-tighter mb-1 italic">SHOP.CO</h1>
        <p className="text-gray-400 text-center font-bold text-[10px] uppercase tracking-widest mb-8">Sign in to your account</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-[9px] font-black uppercase text-gray-400 ml-4 tracking-wider">Email Address</label>
            <input 
              type="email" className="w-full mt-1 bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
              placeholder="admin@shop.co" value={email} onChange={(e) => setEmail(e.target.value)} required
            />
          </div>

          <div>
            <label className="text-[9px] font-black uppercase text-gray-400 ml-4 tracking-wider">Password</label>
            <input 
              type="password" className="w-full mt-1 bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
              placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required
            />
          </div>

          <div className="flex justify-end pr-2">
            
            <button 
              type="button" 
              onClick={() => setShowModal(true)} 
              className="text-[9px] font-black text-blue-500 uppercase hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button disabled={loading} className="w-full py-4 bg-black text-white rounded-2xl font-bold text-sm shadow-lg hover:scale-[1.01] active:scale-95 transition-all mt-2">
            {loading ? "Authenticating..." : "Login Now"}
          </button>
        </form>

        <p className="text-center mt-8 text-xs font-bold text-gray-400">
          Don't have an account? <span onClick={() => navigate('/signup')} className="text-black underline cursor-pointer">Create Account</span>
        </p>
      </div>
    </div>
  );
};

export default Login;