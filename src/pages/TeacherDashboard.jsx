import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { BookOpen, UploadCloud, Users, Download } from "lucide-react";

export default function TeacherDashboard() {
  return (
    <div className="flex bg-[#fcfaff] min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-700">LMS Dashboard</h1>
          <button className="bg-purple-500 text-white px-6 py-2 rounded-xl hover:bg-purple-600 transition-all">
            Logout
          </button>
        </div>

        {/* Top Stats - Lilac Theme */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Courses" value="8" icon={<BookOpen />} bgColor="bg-purple-400" />
          <StatCard title="Total Uploads" value="25" icon={<UploadCloud />} bgColor="bg-indigo-400" />
          <StatCard title="Total Students" value="120" icon={<Users />} bgColor="bg-violet-400" />
          <StatCard title="Total Downloads" value="45" icon={<Download />} bgColor="bg-fuchsia-400" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-purple-50">
            <h2 className="text-xl font-bold text-gray-700 mb-6">Upload New Notes</h2>
            <div className="space-y-4">
              <select className="w-full p-3 bg-purple-50/50 border border-purple-100 rounded-xl outline-none text-gray-600">
                <option>Select Course</option>
                <option>Web Engineering</option>
                <option>Software Engineering</option>
              </select>
              
              <div className="border-2 border-dashed border-purple-100 rounded-xl p-6 text-center">
                <p className="text-sm text-purple-300 mb-4">Choose File (PDF, PPTX, DOCX)</p>
                <button className="bg-purple-400 text-white px-6 py-2 rounded-lg hover:bg-purple-500 transition-all">
                  Upload
                </button>
              </div>
            </div>
          </div>

          {/* Recent Materials Section */}
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-purple-50">
            <h2 className="text-xl font-bold text-gray-700 mb-6">Recent Materials</h2>
            <div className="space-y-3">
              {["Lecture 1 Notes.pdf", "Chapter 2 Presentation.pptx", "Assignment 3.docx"].map((file, index) => (
                <div key={index} className="flex justify-between items-center p-3 hover:bg-purple-50/50 rounded-xl transition-all border-b border-purple-50 last:border-0">
                  <span className="text-gray-600 text-sm font-medium">{file}</span>
                  <button className="text-purple-500 text-xs font-bold border border-purple-200 px-3 py-1 rounded-lg hover:bg-purple-100 transition-all">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}