import { LayoutDashboard, BookOpen, Upload, User, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-white text-gray-600 p-5 border-r border-purple-100 flex flex-col">
      <h1 className="text-2xl font-bold mb-10 text-purple-500 px-4">LMS</h1>

      <ul className="space-y-4 flex-1">
        <li>
          <Link to="/student-dashboard" className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-purple-50 hover:text-purple-400 transition-all text-purple-600 bg-purple-100 font-bold">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
        </li>

        <li>
          <div className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 hover:text-purple-400 rounded-2xl cursor-pointer transition-all">
            <BookOpen size={18} />
            My Courses
          </div>
        </li>

        <li>
          <Link to="/teacher-dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 hover:text-purple-400 rounded-2xl transition-all">
            <Upload size={18} />
            Teacher Mode
          </Link>
        </li>
      </ul>

      {/* Logout button links back to the Login page */}
      <Link to="/login" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-rose-400 transition-colors mt-auto">
        <LogOut size={18} />
        Logout
      </Link>
    </div>
  );
}