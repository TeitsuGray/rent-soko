import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function SignupPage(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("tenant");
  const navigate = useNavigate();
  const handleSubmit = (e)=>{ e.preventDefault(); console.log("signup",{email,role}); navigate(role==="tenant"?"/tenant":"/landlord"); };
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        <input type="password" className="w-full border p-2 rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <select value={role} onChange={e=>setRole(e.target.value)} className="w-full border p-2 rounded">
          <option value="tenant">Tenant</option>
          <option value="landlord">Landlord</option>
        </select>
        <button className="w-full bg-green-600 text-white p-2 rounded">Sign Up</button>
      </form>
    </div>
  );
}
