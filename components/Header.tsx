
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          <i className="fa-solid fa-satellite-dish mr-2 text-blue-600"></i>
          แอปบันทึกภาพสายตรวจ
        </h1>
      </div>
    </header>
  );
};

export default Header;
