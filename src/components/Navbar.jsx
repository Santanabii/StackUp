import React from 'react';

const Navbar = ({ view, setView, openAuth, user, onLogout }) => {
  return (
    <nav className="bg-white shadow-sm px-6 md:px-12 py-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <div 
        className="text-2xl font-black text-[#0F4C5C] cursor-pointer" 
        onClick={() => setView('landing')}
      >
        StackUp<span className="text-[#E36414]">.</span>
      </div>

      <div className="flex items-center gap-6 md:gap-10">
        {/* Navigation Links */}
        {view !== 'dashboard' && (
          <button 
            onClick={() => setView('landing')}
            className={`text-sm font-bold transition ${view === 'landing' ? 'text-[#E36414]' : 'text-[#2F3E46] hover:text-[#0F4C5C]'}`}
          >
            Home
          </button>
        )}

        <div className="flex items-center gap-4">
          {view === 'dashboard' ? (
            <>
              <span className="text-[#2F3E46] text-sm font-bold hidden sm:block">
                Hi, {user?.name?.split(' ')[0]}
              </span>
              <button 
                onClick={onLogout} 
                className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-red-500 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => openAuth('login')}
                className="text-sm font-bold text-[#0F4C5C] hover:text-[#E36414] transition"
              >
                Login
              </button>

              <button 
                onClick={() => openAuth('signup')} 
                className="bg-[#0F4C5C] text-white px-6 py-2 rounded-full text-sm font-bold shadow-md hover:bg-[#0a3540] transition-all transform hover:-translate-y-0.5"
              >
                Get Started
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;