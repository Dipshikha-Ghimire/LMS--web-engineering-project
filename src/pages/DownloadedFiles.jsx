import React from 'react';
import Sidebar from '../components/Sidebar';

const DownloadedFiles = () => {
  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Downloaded Files</h1>
        <div className="bg-white p-16 rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
          <p className="text-gray-400 text-xl font-medium italic">No files downloaded yet.</p>
        </div>
      </main>
    </div>
  );
};

export default DownloadedFiles;