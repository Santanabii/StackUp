import React, { useState, useEffect } from 'react';

const Dashboard = ({ user }) => {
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

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('stackup_books');
    return saved ? JSON.parse(saved) : dummyBooks;
  });

  const [showForm, setShowForm] = useState(false);
  const [ratingTarget, setRatingTarget] = useState(null);

  // --- NEW: SEARCH & FILTER STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem('stackup_books', JSON.stringify(books));
  }, [books]);

  // --- NEW: FILTERING LOGIC ---
  const filteredBooks = books.filter(book => {
    const matchesSearch = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || book.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const readThisMonth = books.filter(book => {
    if (!book.dateCompleted || book.status !== 'Read') return false;
    const completedDate = new Date(book.dateCompleted);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return completedDate >= thirtyDaysAgo;
  }).length;

  const handleStatusChange = (id, newStatus) => {
    if (newStatus === 'Read') {
      setRatingTarget(id);
    } else {
      setBooks(books.map(book => 
        book.id === id ? { ...book, status: newStatus, dateCompleted: null, rating: 0 } : book
      ));
    }
  };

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
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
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
                + Add Book
              </button>
            </div>
          </div>

          {/* --- SEARCH & FILTER BAR --- */}
          <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-[2rem] shadow-sm">
            <div className="relative flex-1 w-full">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">🔍</span>
              <input 
                type="text"
                placeholder="Search by title or author..."
                className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-[#0F4C5C]/10 font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <select 
              className="w-full md:w-48 p-3 bg-gray-50 rounded-xl outline-none font-bold text-[#0F4C5C] cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Books</option>
              <option value="Reading">Currently Reading</option>
              <option value="Read">Completed</option>
              <option value="Not Read">To Read</option>
            </select>
          </div>
        </header>

        {/* BOOKS GRID (Now using filteredBooks) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {filteredBooks.length > 0 ? (
            filteredBooks.map(book => (
              <div key={book.id} className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100">
                <div className="relative h-72">
                  <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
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
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white/50 rounded-[3rem] border-2 border-dashed border-gray-200">
              <p className="text-xl font-bold text-gray-400">No books found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* RATING "TOAST" */}
      {ratingTarget && (
        <div className="fixed inset-0 z-[150] flex items-end justify-center pb-12 px-4 bg-black/20 backdrop-blur-sm">
          <form 
            onSubmit={submitRating} 
            className="bg-[#0F4C5C] text-white p-8 rounded-[2.5rem] shadow-2xl border-4 border-[#E36414] w-full max-w-md animate-in slide-in-from-bottom-10"
          >
            <h3 className="text-2xl font-black mb-4 text-center">Finished the book? 🎉</h3>
            <div className="space-y-5">
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Your Rating</label>
                <select name="rating" required className="w-full bg-white/10 p-4 rounded-2xl border-none outline-none font-bold text-white text-lg">
                  {[5,4,3,2,1].map(num => <option key={num} value={num} className="text-black">{num} Stars</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Completion Date</label>
                <input type="date" name="dateCompleted" required defaultValue={new Date().toISOString().split('T')[0]} className="w-full bg-white/10 p-4 rounded-2xl text-white outline-none border-none font-bold" />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 bg-[#E36414] py-4 rounded-2xl font-black text-lg shadow-lg">Complete Log</button>
                <button type="button" onClick={() => setRatingTarget(null)} className="flex-1 bg-white/10 py-4 rounded-2xl font-bold">Not yet</button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* ADD BOOK MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F4C5C]/40 backdrop-blur-md">
          <form onSubmit={handleAddBook} className="bg-white w-full max-w-xl rounded-[3rem] p-10 shadow-2xl">
            <h2 className="text-3xl font-black text-[#0F4C5C] mb-8">New Entry</h2>
            <div className="space-y-4">
              <input name="title" placeholder="Book Title" required className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none" />
              <input name="author" placeholder="Author" required className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none" />
              <input name="image" placeholder="Image URL" className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none" />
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
              <button type="submit" className="bg-[#E36414] text-white py-5 rounded-2xl font-black text-lg">Save Book</button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-100 text-gray-400 py-5 rounded-2xl font-black text-lg">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;