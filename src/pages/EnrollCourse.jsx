import React from 'react';
import Sidebar from '../components/Sidebar';

const EnrollCourse = () => {
  const courses = [
    { id: 'CS301', name: 'Web Engineering' },
    { id: 'CS302', name: 'Software Engineering' },
    { id: 'CS303', name: 'Database Systems' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Enroll Courses</h1>
        <p className="text-gray-500 mb-10 font-medium">Available Courses</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {courses.map((course) => (
            <div key={course.id} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-1">{course.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{course.id}</p>
              <button className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-700 transition-all">
                Enroll
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold mb-4">My Enrolled Courses</h2>
          <p className="text-gray-400 font-medium">You haven't enrolled in any course.</p>
        </div>
      </main>
    </div>
  );
};

export default EnrollCourse;