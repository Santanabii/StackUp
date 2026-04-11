import React, { useState } from 'react';

const Auth = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // LOGIN LOGIC
      const savedUser = JSON.parse(localStorage.getItem('stackup_user'));
      if (savedUser && savedUser.email === email && savedUser.password === password) {
        onAuthSuccess(savedUser);
      } else {
        alert("Invalid credentials or user doesn't exist!");
      }
    } else {
      // SIGN UP LOGIC
      const newUser = { name, email, password };
      localStorage.setItem('stackup_user', JSON.stringify(newUser));
      alert("Account created! You can now log in.");
      setIsLogin(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1DE] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full border-t-8 border-[#0F4C5C]">
        <h2 className="text-3xl font-bold text-[#0F4C5C] mb-2">
          {isLogin ? 'Welcome Back' : 'Join StackUp'}
        </h2>
        <p className="text-gray-500 mb-6 text-sm">
          {isLogin ? 'Enter your details to access your shelf.' : 'Create a library that grows with you.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-[#2F3E46] mb-1">Full Name</label>
              <input 
                type="text" required
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#0F4C5C] outline-none"
                value={name} onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-[#2F3E46] mb-1">Email Address</label>
            <input 
              type="email" required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#0F4C5C] outline-none"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#2F3E46] mb-1">Password</label>
            <input 
              type="password" required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#0F4C5C] outline-none"
              value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-[#E36414] text-white p-3 rounded-lg font-bold hover:bg-[#BF5512] transition shadow-md">
            {isLogin ? 'Login' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account?" : "Already a member?"} 
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-1 text-[#0F4C5C] font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;