import React from "react";

const Header = ({todos}) => {
  return (
    <header className='bg-white rounded-xl shadow-md p-6 mb-8'>
      <div className='flex flex-col md:flex-row justify-between items-center'>
        <div className='mb-4 md:mb-0'>
          <h1 className='text-3xl font-bold text-gray-800'>Task Manager</h1>
          <p className='text-gray-600 mt-1'>Organize your work and life</p>
        </div>
        <div className='flex space-x-6'>
          <div className='text-center'>
            <span className='block text-2xl font-bold text-indigo-600'>{todos.length}</span>
            <span className='text-sm text-gray-500'>Total Tasks</span>
          </div>
          <div className='text-center'>
            <span className='block text-2xl font-bold text-green-600'>{todos.filter((t) => t.status === "completed").length}</span>
            <span className='text-sm text-gray-500'>Completed</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
