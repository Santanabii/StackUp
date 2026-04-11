import React from 'react';

const Navbar = ({ view, setView, user, onLogout }) => {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <div 
        className="text-2xl font-black text-[#0F4C5C] cursor-pointer" 
        onClick={() => setView('landing')}
      >
        StackUp<span className="text-[#E36414]">.</span>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {view === 'dashboard' ? (
          <>
            <span className="text-[#2F3E46] font-medium hidden md:block">
              Welcome, {user?.name || 'Reader'}
            </span>
            <button 
              onClick={onLogout} 
              className="text-sm font-bold text-gray-400 hover:text-red-500 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {/* Login Button */}
            <button 
              onClick={() => setView('auth')}
              className="text-sm font-bold text-[#0F4C5C] hover:text-[#E36414] transition"
            >
              Login
            </button>

            {/* Get Started Button */}
            <button 
              onClick={() => setView('auth')} 
              className="bg-[#0F4C5C] text-white px-6 py-2 rounded-full text-sm font-bold shadow-sm hover:bg-[#0a3540] transition transform hover:scale-105"
            >
              Get Started
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;