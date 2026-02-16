import { Mail, Lock, User, Users, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import Input from "../components/input";
import { Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    if (e) e.preventDefault();

    // Basic Name Check
    if (name.length < 2) {
      setError("Please enter your full name");
      return;
    }

    // TASK 2: Flexible Email Verification (Any prefix @ any domain)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // TASK 3: Minimum 8 digit password
    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }

    if (!role || role === "Select role") {
      setError("Please select a role (Student or Teacher)");
      return;
    }

    setError("");
    alert(`Account created for ${name}! ✨`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcfaff]">
      <div className="bg-white w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl shadow-purple-100 border border-purple-50">
        <h1 className="text-3xl font-bold text-center mb-2 text-slate-700">Create Account</h1>
        <p className="text-center text-purple-300 mb-8 text-sm font-medium">Join our learning community</p>

        <form onSubmit={handleSignup} className="space-y-5">
          {/* Name Input */}
          <Input 
            icon={<User className="text-purple-300" size={20} />} 
            placeholder="Full Name" 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* Email Input */}
          <Input 
            icon={<Mail className="text-purple-300" size={20} />} 
            placeholder="email@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password Input with Toggle */}
          <div className="relative">
            <Input 
              icon={<Lock className="text-purple-300" size={20} />} 
              type={showPassword ? "text" : "password"} 
              placeholder="Password (8+ characters)" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-200 hover:text-purple-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Role Selection */}
          <div className="flex items-center gap-3 bg-purple-50/50 border border-purple-100 rounded-2xl px-4 py-3">
            <Users className="text-purple-300" size={20} />
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-600 appearance-none cursor-pointer"
            >
              <option value="">Select role</option>
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
            </select>
          </div>

          {error && (
            <p className="text-rose-400 text-xs text-center font-semibold bg-rose-50 py-2 rounded-lg border border-rose-100">
              {error}
            </p>
          )}

          <button 
            type="submit"
            className="w-full mt-4 bg-[#c084fc] hover:bg-[#a855f7] text-white py-4 rounded-2xl shadow-lg shadow-purple-100 transition-all active:scale-95 font-bold"
          >
            Sign up
          </button>
        </form>

        <p className="text-sm text-center mt-8 text-slate-400">
          Already have an account? 
          <Link to="/login" className="text-[#a855f7] font-bold hover:underline ml-1">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}