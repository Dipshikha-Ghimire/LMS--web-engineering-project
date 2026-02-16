import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { User, Mail, ShieldCheck } from 'lucide-react';

const Profile = () => {
  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Profile</h1>

        <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 max-w-4xl">
          <div className="flex items-center gap-8 mb-10 pb-10 border-b border-gray-50">
            {/* Circular Avatar from reference */}
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              D
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Demo User</h2>
              <p className="text-gray-400 font-medium">Student</p>
            </div>
          </div>

          <div className="space-y-8 mb-10">
            <div className="flex items-center gap-4 text-gray-600">
              <User className="text-[#A855F7]" size={24} />
              <span className="font-semibold text-lg">Demo User</span>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <Mail className="text-[#A855F7]" size={24} />
              <span className="font-semibold text-lg">demo@example.com</span>
            </div>
            <div className="flex items-center gap-4 text-gray-600">
              <ShieldCheck className="text-[#A855F7]" size={24} />
              <span className="font-semibold text-lg">Student Account</span>
            </div>
          </div>

          <Link 
            to="/edit-profile"
            className="inline-block bg-blue-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition-all"
          >
            Edit Profile
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Profile;