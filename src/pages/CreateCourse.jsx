import React from 'react';
import Sidebar from '../components/Sidebar';

const CreateCourse = () => {
  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Create Course</h1>

        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm max-w-3xl mb-10">
          <h2 className="text-xl font-bold mb-6">New Course</h2>
          <form className="space-y-6">
            <input 
              type="text" 
              placeholder="Course Title"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500"
            />
            <input 
              type="text" 
              placeholder="Course Code (e.g. CS301)"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500"
            />
            <textarea 
              placeholder="Course Description"
              rows="4"
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500"
            ></textarea>
            <button className="bg-blue-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
              Create Course
            </button>
          </form>
        </div>

        <h2 className="text-2xl font-bold mb-6">My Courses</h2>
        <p className="text-gray-400 font-medium">No courses created yet.</p>
      </main>
    </div>
  );
};

export default CreateCourse;