import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fdfaff] flex flex-col items-center justify-center p-6 text-center">
      {/* Decorative Badge */}
      <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-purple-500 mb-6 border border-purple-50">
        <Sparkles size={18} />
        <span className="text-sm font-semibold uppercase tracking-widest">Digital Learning</span>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-6">
       One Platform <br /> 
        <span className="text-purple-500">Endless Lessons</span>
      </h1>
      
      <p className="text-gray-500 text-lg mb-10 max-w-lg">
        The most easy way to manage your courses and notes. 
        Ready to start learning?
      </p>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/login" className="bg-purple-500 text-white px-10 py-4 rounded-2xl font-bold shadow-lg shadow-purple-100 hover:bg-purple-600 transition-all">
          Login
        </Link>
        <Link to="/signup" className="bg-white text-purple-500 border-2 border-purple-100 px-10 py-4 rounded-2xl font-bold hover:bg-purple-50 transition-all">
          Sign up
        </Link>
      </div>
    </div>
  );
}