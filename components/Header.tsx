
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <h1 className="text-xl font-semibold text-gray-800 dark:text-white">Policymaker Dashboard</h1>
      <div className="flex items-center">
        <span className="text-sm text-gray-600 dark:text-gray-300">Welcome, Admin</span>
      </div>
    </header>
  );
};

export default Header;
