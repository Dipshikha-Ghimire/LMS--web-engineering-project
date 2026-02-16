import React from 'react';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import { BookOpen, FileText, Download, Bell } from 'lucide-react';

const StudentDashboard = () => {
  const materials = [
    { name: "Web Engineering - Unit 1.pdf", type: "pdf" },
    { name: "Software Engineering - UML.pptx", type: "pptx" },
    { name: "Database Notes.docx", type: "docx" },
    { name: "React Intro Video.mp4", type: "video" }
  ];

  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
          <button className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all">
            Logout
          </button>
        </div>

        {/* Stats Grid - Matching your reference gradients */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard 
            title="My Courses" value="4" icon={BookOpen} 
            colorClass="bg-gradient-to-r from-blue-500 to-blue-600" 
          />
          <StatCard 
            title="Available Notes" value="18" icon={FileText} 
            colorClass="bg-gradient-to-r from-green-400 to-green-500" 
          />
          <StatCard 
            title="Downloads" value="9" icon={Download} 
            colorClass="bg-gradient-to-r from-purple-500 to-purple-600" 
          />
          <StatCard 
            title="Updates" value="3" icon={Bell} 
            colorClass="bg-gradient-to-r from-orange-500 to-orange-600" 
          />
        </div>

        {/* Learning Materials Section */}
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-8">Learning Materials</h2>
          <div className="space-y-4">
            {materials.map((item, index) => (
              <div key={index} className="flex justify-between items-center p-4 border-b border-gray-50 last:border-0">
                <span className="text-gray-700 font-medium">{item.name}</span>
                <button className="bg-green-500 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-green-600 transition-all">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;