import React, { useState } from "react";
import { auth, db } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const user = res.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name,
        email,
        role: "user", 
      });

      alert("Account Created!");
      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] flex items-center justify-center p-4">
      
      <div className="bg-white w-full max-w-[400px] p-8 md:p-10 rounded-[2.5rem] shadow-sm border border-gray-100 animate-in fade-in zoom-in-95 duration-500">
        <h1 className="text-2xl font-black text-center tracking-tighter mb-2 italic uppercase">Become a Member</h1>
        <p className="text-gray-400 text-center font-bold text-[10px] uppercase tracking-widest mb-8">Join the community</p>
        
        <form onSubmit={handleSignup} className="space-y-4">
          <input 
            type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
            placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required
          />
          <input 
            type="email" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
            placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required
          />
          <input 
            type="password" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm outline-none focus:ring-2 focus:ring-black transition-all"
            placeholder="Create Password" value={password} onChange={(e) => setPassword(e.target.value)} required
          />
          <button className="w-full py-4 bg-black text-white rounded-2xl font-bold text-sm shadow-lg mt-2 hover:scale-[1.01] active:scale-95 transition-all">
            Join Now
          </button>
        </form>

        <p className="text-center mt-8 text-xs font-bold text-gray-400">
          Already a member? <span onClick={() => navigate('/login')} className="text-black underline cursor-pointer">Login</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;