import React, { useState, useEffect } from 'react';

const Auth = ({ onAuthSuccess, mode }) => {
  // Sync the form view with the mode requested from Navbar/Landing
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Update form type if user clicks a different button in the Navbar
  useEffect(() => {
    setIsLogin(mode === 'login');
  }, [mode]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // LOGIN LOGIC
      const savedUser = JSON.parse(localStorage.getItem('stackup_user'));
      if (savedUser && savedUser.email === email && savedUser.password === password) {
        onAuthSuccess(savedUser);
      } else {
        alert("Invalid credentials or account does not exist!");
      }
    } else {
      // SIGN UP LOGIC
      const newUser = { name, email, password };
      localStorage.setItem('stackup_user', JSON.stringify(newUser));
      alert("Account created successfully! Please log in.");
      setIsLogin(true);
    }
  };

  return (
    <div className="min-h-[90vh] bg-[#F4F1DE] flex items-center justify-center p-6">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full border-t-[12px] border-[#0F4C5C]">
        <h2 className="text-4xl font-black text-[#0F4C5C] mb-2">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-gray-400 font-medium mb-8">
          {isLogin ? 'Login to access your personal shelf.' : 'Start building your digital library today.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-[#2F3E46] mb-2 ml-1">Full Name</label>
              <input 
                type="text" required
                className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0F4C5C] transition-all"
                value={name} onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-[#2F3E46] mb-2 ml-1">Email Address</label>
            <input 
              type="email" required
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0F4C5C] transition-all"
              value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="reader@stackup.com"
            />
          </div>
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-[#2F3E46] mb-2 ml-1">Password</label>
            <input 
              type="password" required
              className="w-full p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0F4C5C] transition-all"
              value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          
          <button type="submit" className="w-full bg-[#E36414] text-white py-5 rounded-2xl font-black text-lg hover:bg-[#BF5512] transition-colors shadow-lg mt-4">
            {isLogin ? 'Login to Shelf' : 'Join StackUp'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-bold text-gray-500">
          {isLogin ? "New to the library?" : "Already a member?"} 
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-[#0F4C5C] hover:underline"
          >
            {isLogin ? 'Create an account' : 'Login here'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;