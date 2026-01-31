import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { Book, FileText, Download, Bell } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="flex bg-[#fdfaff] min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="bg-gradient-to-r from-purple-200 to-violet-100 p-8 rounded-[2.5rem] mb-8 text-purple-900 shadow-sm">
          <h2 className="text-3xl font-bold">Welcome Back! ✨</h2>
          <p className="opacity-80">Ready to start your  learning journey?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="My Courses" value="4" icon={<Book />} bgColor="bg-purple-400" />
          <StatCard title="Available Notes" value="18" icon={<FileText />} bgColor="bg-indigo-400" />
          <StatCard title="Downloads" value="9" icon={<Download />} bgColor="bg-violet-400" />
          <StatCard title="Updates" value="3" icon={<Bell />} bgColor="bg-fuchsia-400" />
        </div>

        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-purple-50">
          <h3 className="text-xl font-bold text-gray-700 mb-6">Learning Materials</h3>
          <div className="space-y-4">
            {["Web Engineering - Unit 1.pdf", "Software Engineering - UML.pptx"].map((file, i) => (
              <div key={i} className="flex justify-between items-center p-4 hover:bg-purple-50 rounded-2xl transition-all">
                <span className="text-gray-600 font-medium">{file}</span>
                <button className="text-purple-500 font-bold border-2 border-purple-100 px-4 py-1 rounded-xl hover:bg-purple-100">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}