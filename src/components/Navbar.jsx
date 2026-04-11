import React from 'react';

const Navbar = ({ view, setView, user, onLogout }) => {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="text-2xl font-black text-[#0F4C5C] cursor-pointer" onClick={() => setView('landing')}>
        StackUp<span className="text-[#E36414]">.</span>
      </div>
      <div className="flex items-center gap-6">
        {view === 'dashboard' ? (
          <button onClick={onLogout} className="text-sm font-bold text-gray-400 hover:text-red-500 transition">Logout</button>
        ) : (
          <button onClick={() => setView('auth')} className="bg-[#0F4C5C] text-white px-6 py-2 rounded-full text-sm font-bold shadow-sm">Get Started</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;