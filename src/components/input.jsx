import React from 'react';

const Input = ({ icon, type = "text", placeholder, value, onChange }) => {
  return (
    <div className="relative flex items-center">
      <div className="absolute left-4">
        {icon}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full pl-12 pr-4 py-3 bg-purple-50/50 border border-purple-100 rounded-2xl focus:ring-2 focus:ring-purple-200 focus:bg-white outline-none transition-all text-gray-600 placeholder:text-purple-200"
      />
    </div>
  );
};

export default Input;


