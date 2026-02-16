import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye } from 'lucide-react';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFCFE] p-4">
      <div className="bg-white w-full max-w-md p-10 rounded-[2.5rem] shadow-xl shadow-purple-100/50 border border-purple-50">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-[#1e293b] mb-2">Welcome Back</h1>
          <p className="text-[#D8B4FE] font-medium">Please enter your details</p>
        </div>

        <form className="space-y-6">
          {/* Email Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="text-[#D8B4FE]" size={20} />
            </div>
            <input
              type="email"
              className="w-full pl-12 pr-4 py-4 bg-[#F8F9FF] border border-gray-200 rounded-2xl focus:outline-none focus:border-[#A855F7] transition-all"
              placeholder="d123@gmail.com"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className="text-[#D8B4FE]" size={20} />
            </div>
            <input
              type="password"
              className="w-full pl-12 pr-12 py-4 bg-[#F8F9FF] border border-gray-200 rounded-2xl focus:outline-none focus:border-[#A855F7] transition-all"
              placeholder="••••••••••"
            />
            <button type="button" className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-300">
              <Eye size={20} />
            </button>
          </div>

          <div className="bg-red-50 text-[#f43f5e] p-3 rounded-xl text-center text-sm font-medium">
            Please enter a valid email address
          </div>

          <Link 
            to="/student-dashboard"
            className="block w-full bg-[#A855F7] text-white py-4 rounded-2xl font-bold text-lg text-center shadow-lg shadow-purple-200 hover:bg-[#9333EA] transition-all"
          >
            Login
          </Link>
        </form>

        <p className="text-center mt-8 text-gray-400 font-medium">
          Don't have an account? <Link to="/signup" className="text-[#A855F7] font-bold">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;