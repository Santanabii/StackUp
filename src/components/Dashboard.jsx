import React, { useState, useEffect } from 'react';

const Dashboard = ({ user }) => {
  // --- DUMMY DATA ---
  const dummyBooks = [
    {
      id: 1, title: "The Midnight Library", author: "Matt Haig", year: "2020",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
      status: "Read", rating: 5, dateAdded: "2026-03-01", dateCompleted: "2026-04-05"
    },
    {
      id: 2, title: "Atomic Habits", author: "James Clear", year: "2018",
      image: "https://images.unsplash.com/photo-1589998059171-988d887df64e?auto=format&fit=crop&q=80&w=400",
      status: "Reading", rating: 0, dateAdded: "2026-04-10", dateCompleted: null
    }
  ];

  // --- STATE ---
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('stackup_books');
    return saved ? JSON.parse(saved) : dummyBooks;
  });

  const [showForm, setShowForm] = useState(false);
  const [ratingTarget, setRatingTarget] = useState(null); // Tracks which book is being completed

  // --- PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem('stackup_books', JSON.stringify(books));
  }, [books]);

  // --- STATS CALCULATION ---
  const readThisMonth = books.filter(book => {
    if (!book.dateCompleted || book.status !== 'Read') return false;
    const completedDate = new Date(book.dateCompleted);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return completedDate >= thirtyDaysAgo;
  }).length;

  // --- UPDATED STATUS CHANGE LOGIC ---
  const handleStatusChange = (id, newStatus) => {
    if (newStatus === 'Read') {
      setRatingTarget(id); // Open the completion toast
    } else {
      setBooks(books.map(book => 
        book.id === id ? { ...book, status: newStatus, dateCompleted: null, rating: 0 } : book
      ));
    }
  };

  // --- SUBMIT RATING FROM FLOATING TOAST ---
  const submitRating = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    setBooks(books.map(book => {
      if (book.id === ratingTarget) {
        return {
          ...book,
          status: 'Read',
          rating: parseInt(formData.get('rating')),
          dateCompleted: formData.get('dateCompleted') || new Date().toISOString().split('T')[0]
        };
      }
      return book;
    }));
    setRatingTarget(null);
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newBook = {
      id: Date.now(),
      title: formData.get('title'),
      author: formData.get('author'),
      year: formData.get('year'),
      image: formData.get('image') || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400',
      status: formData.get('status'),
      rating: 0,
      dateAdded: new Date().toISOString().split('T')[0],
      dateCompleted: null,
    };
    setBooks([newBook, ...books]);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F1DE] p-6 md:p-12 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-[#0F4C5C]">StackUp Shelf</h1>
            <p className="text-[#2F3E46] mt-2 italic text-lg opacity-70">Welcome back, {user?.name || 'Reader'}.</p>
          </div>

          <div className="flex items-center gap-6">
            <div className="bg-white p-5 rounded-2xl shadow-sm border-l-8 border-[#E36414]">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Monthly Progress</p>
              <p className="text-3xl font-black text-[#0F4C5C]">{readThisMonth} <span className="text-sm font-normal text-gray-500">Books Read</span></p>
            </div>
            <button 
              onClick={() => setShowForm(true)}
              className="bg-[#0F4C5C] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#0a3540] transition transform hover:scale-105 shadow-xl"
            >
              + Add to Stack
            </button>
          </div>
        </header>

        {/* BOOKS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {books.map(book => (
            <div key={book.id} className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100">
              
              <div className="relative h-72">
                <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
                {/* DROPDOWN STATUS MENU */}
                <div className="absolute top-4 left-4">
                  <select 
                    value={book.status}
                    onChange={(e) => handleStatusChange(book.id, e.target.value)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase shadow-xl outline-none cursor-pointer border-none appearance-none transition-colors ${
                      book.status === 'Read' ? 'bg-green-500 text-white' : 
                      book.status === 'Reading' ? 'bg-[#E36414] text-white' : 'bg-gray-500 text-white'
                    }`}
                  >
                    <option value="Not Read">Not Read</option>
                    <option value="Reading">Reading</option>
                    <option value="Read">Read</option>
                  </select>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-black text-[#2F3E46] leading-tight mb-1">{book.title}</h3>
                <p className="text-gray-400 font-medium mb-4">{book.author} • {book.year}</p>
                
                {book.status === 'Read' && (
                  <div className="bg-[#F4F1DE]/50 p-4 rounded-2xl mb-6 flex justify-between items-center border border-[#0F4C5C]/5">
                    <span className="text-[#E36414] font-black text-lg">{"★".repeat(book.rating)}</span>
                    <span className="text-[10px] font-black text-[#0F4C5C] opacity-60">{book.dateCompleted}</span>
                  </div>
                )}

                <div className="mt-auto pt-6 border-t border-gray-50 flex justify-between items-center">
                   <button 
                    onClick={() => setBooks(books.filter(b => b.id !== book.id))}
                    className="text-red-300 hover:text-red-500 text-xs font-bold transition-colors"
                   >
                     Remove
                   </button>
                   <span className="text-[10px] text-gray-300 font-black uppercase tracking-tighter">Added {book.dateAdded}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RATING "TOAST" - Appears when status is set to Read */}
      {ratingTarget && (
        <div className="fixed inset-0 z-[150] flex items-end justify-center pb-12 px-4 bg-black/20 backdrop-blur-sm">
          <form 
            onSubmit={submitRating} 
            className="bg-[#0F4C5C] text-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-[#E36414] w-full max-w-md animate-in slide-in-from-bottom-10"
          >
            <h3 className="text-2xl font-black mb-4 text-center">Finished the book? 🎉</h3>
            <p className="text-gray-300 text-center text-sm mb-6">Log your completion details to update your shelf stats.</p>
            
            <div className="space-y-5">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Your Rating</label>
                <select name="rating" required className="w-full bg-white/10 p-4 rounded-2xl border-none outline-none font-bold text-white text-lg">
                  {[5,4,3,2,1].map(num => <option key={num} value={num} className="text-black">{num} Stars</option>)}
                </select>
              </div>
              
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Completion Date</label>
                <input 
                  type="date" name="dateCompleted" required 
                  defaultValue={new Date().toISOString().split('T')[0]} 
                  className="w-full bg-white/10 p-4 rounded-2xl text-white outline-none border-none font-bold" 
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-[#E36414] py-4 rounded-2xl font-black text-lg hover:bg-[#BF5512] transition-colors shadow-lg">
                  Complete Log
                </button>
                <button 
                  type="button" 
                  onClick={() => setRatingTarget(null)} 
                  className="flex-1 bg-white/10 py-4 rounded-2xl font-bold hover:bg-white/20 transition-colors"
                >
                  Not yet
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* ADD BOOK MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F4C5C]/40 backdrop-blur-md">
          <form 
            onSubmit={handleAddBook} 
            className="bg-white w-full max-w-xl rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95 duration-200"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-[#0F4C5C]">New Entry</h2>
              <button type="button" onClick={() => setShowForm(false)} className="text-gray-300 hover:text-gray-600 text-2xl font-bold">&times;</button>
            </div>
            
            <div className="space-y-4">
              <input name="title" placeholder="Book Title" required className="w-full p-4 bg-gray-50 rounded-2xl outline-none focus:ring-4 focus:ring-[#0F4C5C]/5" />
              <input name="author" placeholder="Author" required className="w-full p-4 bg-gray-50 rounded-2xl outline-none" />
              <input name="image" placeholder="Image URL (e.g. https://...)" className="w-full p-4 bg-gray-50 rounded-2xl outline-none" />
              
              <div className="flex gap-4">
                <select name="status" className="flex-1 p-4 bg-gray-50 rounded-2xl outline-none font-bold text-[#0F4C5C]">
                  <option value="Not Read">Not Read</option>
                  <option value="Reading">Reading</option>
                  <option value="Read">Read</option>
                </select>
                <input name="year" placeholder="Year" className="w-1/3 p-4 bg-gray-50 rounded-2xl outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              <button type="submit" className="bg-[#E36414] text-white py-5 rounded-2xl font-black text-lg shadow-lg hover:bg-[#BF5512]">
                Save to Shelf
              </button>
              <button 
                type="button" 
                onClick={() => setShowForm(false)} 
                className="bg-gray-100 text-gray-400 py-5 rounded-2xl font-black text-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;