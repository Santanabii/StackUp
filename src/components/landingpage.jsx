import React from 'react';

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-[#F4F1DE] flex flex-col items-center">
     
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-5xl md:text-7xl font-extrabold text-[#2F3E46] mb-6">
          Every book has a <span className="text-[#E36414]">story.</span> <br />
          Keep track of yours.
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mb-10">
          The minimal digital bookshelf for intentional readers. Manage your collection, 
          track your monthly stats, and rate your favorites—all in one place.
        </p>

        {/* CTA Button */}
        <button 
          onClick={onGetStarted}
          className="bg-[#E36414] hover:bg-[#BF5512] text-white px-10 py-4 rounded-full text-xl font-bold transition-all transform hover:scale-105 shadow-lg"
        >
          Start Your Collection
        </button>
      </main>

      {/* Social Proof / Footer */}
      <footer className="p-10 text-gray-400">
        © 2026 Stackd Digital Library. Built for readers.
      </footer>
    </div>
  );
};

export default LandingPage;