import { LayoutDashboard, BookOpen, Upload, User, LogOut, Folder, PlusSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  const linkClass = (path) => 
    `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
      isActive(path) 
      ? "text-purple-600 bg-purple-100 font-bold" 
      : "text-gray-600 hover:bg-purple-50 hover:text-purple-400"
    }`;

  return (
    <div className="w-64 min-h-screen bg-white text-gray-600 p-5 border-r border-purple-100 flex flex-col fixed">
      <h1 className="text-2xl font-bold mb-10 text-purple-500 px-4 italic tracking-tighter">LMS Portal</h1>

      <ul className="space-y-2 flex-1">
        <li>
          <Link to="/student-dashboard" className={linkClass("/student-dashboard")}>
            <LayoutDashboard size={18} /> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/enroll-course" className={linkClass("/enroll-course")}>
            <PlusSquare size={18} /> Enroll Course
          </Link>
        </li>
        <li>
          <Link to="/downloaded-files" className={linkClass("/downloaded-files")}>
            <Folder size={18} /> Downloads
          </Link>
        </li>
        <li>
          <Link to="/teacher-dashboard" className={linkClass("/teacher-dashboard")}>
            <Upload size={18} /> Teacher Mode
          </Link>
        </li>
        <li>
          <Link to="/profile" className={linkClass("/profile")}>
            <User size={18} /> Profile
          </Link>
        </li>
      </ul>

      <Link to="/login" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-rose-400 transition-colors mt-auto border-t border-purple-50 pt-4">
        <LogOut size={18} /> Logout
      </Link>
    </div>
  );
}