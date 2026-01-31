import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Input from "../components/input";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    if (e) e.preventDefault();

    // TASK 2: Verification Logic
    // This checks if the text contains an "@" and ends specifically with "gmail.com"
    // It will accept d123@gmail.com, abc@gmail.com, etc.
    const emailParts = email.split('@');
    if (emailParts.length !== 2 || emailParts[1].toLowerCase() !== "gmail.com") {
      setError("Email must be in the format: prefix@gmail.com");
      return;
    }

    // TASK 3: 8 digit password check
    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    setError("");
    alert("Login Successful! ✨");
    // navigate('/student-dashboard'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcfaff]">
      <div className="bg-white w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl shadow-purple-100 border border-purple-50">
        
        <h1 className="text-3xl font-bold text-center mb-2 text-slate-700">Welcome Back</h1>
        <p className="text-center text-purple-300 mb-10 text-sm font-medium">Please enter your details</p>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Input */}
          <Input 
            icon={<Mail className="text-purple-300" size={20} />} 
            placeholder="example@gmail.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          
          {/* Password Input with Hide/Show Toggle */}
          <div className="relative">
            <Input 
              icon={<Lock className="text-purple-300" size={20} />} 
              type={showPassword ? "text" : "password"} 
              placeholder="Password (8+ characters)" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {/* TASK 3: Show/Hide Button */}
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-200 hover:text-purple-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-rose-400 text-xs text-center font-semibold bg-rose-50 py-2 rounded-lg border border-rose-100">
              {error}
            </p>
          )}

          {/* Lilac Button */}
          <button 
            type="submit"
            className="w-full mt-4 bg-[#c084fc] hover:bg-[#a855f7] text-white py-4 rounded-2xl shadow-lg shadow-purple-100 transition-all active:scale-95 font-bold"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-10 text-slate-400">
          Don’t have an account? 
          <Link to="/signup" className="text-[#a855f7] font-bold hover:underline ml-1">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}