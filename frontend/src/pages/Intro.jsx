import React from 'react';

function Intro() {
  return (
    <div className="min-h-screen bg-white text-gray-800 relative">
      
      {/* Top-right Login / Signup Links */}
      <div className="absolute top-4 right-6 space-x-4">
    
        <a
          href="/login"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Login
        </a>
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen px-6 text-center">
        <h1 className="text-5xl font-bold mb-4 text-blue-600">Welcome to noteIT</h1>
        <p className="text-lg text-gray-600 max-w-xl mb-8">
          Your personal cloud-based notebook. Organize your thoughts, ideas, and tasks — all in one place, accessible from anywhere.
        </p>
        <a 
             href="/signup"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Get Started
        </a>
      </section>
    </div>
  );
}

export default Intro;
