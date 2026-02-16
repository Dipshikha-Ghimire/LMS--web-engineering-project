import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { User, Mail } from 'lucide-react';

const EditProfile = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#FDFCFE]">
      <Sidebar />
      <main className="flex-1 ml-64 p-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-10">Edit Profile</h1>

        <div className="bg-white p-12 rounded-[2.5rem] shadow-sm border border-gray-100 max-w-2xl">
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-bold mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-4 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Enter your name"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 text-gray-400" size={20} />
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
              >
                Save Changes
              </button>
              <button 
                type="button"
                onClick={() => navigate('/profile')}
                className="bg-gray-100 text-gray-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;