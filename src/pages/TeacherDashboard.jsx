import React from 'react';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import { Book, Upload, Users, Download } from 'lucide-react';

export default function TeacherDashboard() {
  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800">Teacher Dashboard</h1>
          <button className="bg-[#A855F7] text-white px-8 py-2 rounded-xl font-bold shadow-md hover:bg-[#9333EA] transition-all">
            Logout
          </button>
        </div>

        {/* Stats Grid - Matching your lilac dashboard reference */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Courses" value="8" icon={Book} colorClass="bg-gradient-to-r from-purple-400 to-purple-500" />
          <StatCard title="Total Uploads" value="25" icon={Upload} colorClass="bg-gradient-to-r from-blue-400 to-blue-500" />
          <StatCard title="Total Students" value="120" icon={Users} colorClass="bg-gradient-to-r from-purple-300 to-purple-400" />
          <StatCard title="Total Downloads" value="45" icon={Download} colorClass="bg-gradient-to-r from-pink-400 to-pink-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Upload Section */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm shadow-purple-50">
            <h2 className="text-2xl font-bold mb-6">Upload New Notes</h2>
            <select className="w-full p-4 rounded-xl bg-gray-50 border-none mb-6 text-gray-500 focus:ring-2 focus:ring-purple-200">
              <option>Select Course</option>
              <option>Web Engineering</option>
              <option>Database Systems</option>
            </select>
            <div className="border-2 border-dashed border-purple-100 rounded-[2rem] p-10 text-center">
              <p className="text-purple-300 mb-4 font-medium">Choose File (PDF, PPTX, DOCX)</p>
              <button className="bg-[#D8B4FE] text-white px-10 py-3 rounded-xl font-bold hover:bg-[#C084FC] transition-all shadow-md">
                Upload
              </button>
            </div>
          </div>

          {/* Recent Materials */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm shadow-purple-50">
            <h2 className="text-2xl font-bold mb-6">Recent Materials</h2>
            <div className="space-y-6">
              {['Lecture 1 Notes.pdf', 'Chapter 2 Presentation.pptx', 'Assignment 3.docx'].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center pb-4 border-b border-gray-50 last:border-0">
                  <span className="text-gray-600 font-medium">{item}</span>
                  <button className="text-[#A855F7] border border-[#F3E8FF] px-4 py-1 rounded-lg text-sm font-bold hover:bg-[#F3E8FF] transition-all">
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