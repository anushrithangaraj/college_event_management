import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
     <header className="bg-white shadow">
  <div className="container mx-auto px-4 py-6">
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-blue-800">
          Kongu Engineering College
        </h1>
        <p className="text-gray-600">Event Management System</p>
      </div>
      <div className="flex items-center space-x-4">
        <a 
          href="/user/login" 
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
        >
          Student Login
        </a>
        <a 
          href="/admin/login" 
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
        >
          Admin Login
        </a>
      </div>
    </div>
  </div>
</header>
      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Welcome to KEC Events Portal
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover and participate in various intra-college and inter-college events.
            Navigate easily to event venues within our campus.
          </p>
        </div>

       
{/* Login Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
  <div className="bg-white rounded-2xl shadow-xl p-8 text-center border-2 border-blue-200">
    <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
      <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-3">
      Student Access
    </h3>
    <p className="text-gray-600 mb-6">
      Login to browse events, register for competitions, and manage your registrations.
    </p>
    <a 
      href="/user/login" 
      className="inline-flex items-center justify-center w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
    >
      Student Login / Register
    </a>
  </div>

  <div className="bg-white rounded-2xl shadow-xl p-8 text-center border-2 border-green-200">
    <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
      <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-3">
      Admin Access
    </h3>
    <p className="text-gray-600 mb-6">
      Manage events, view registrations, and handle event administration.
    </p>
    <a 
      href="/admin/login" 
      className="inline-flex items-center justify-center w-full px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700"
    >
      Admin Login
    </a>
  </div>
</div>
        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Easy Registration</h4>
            <p className="text-sm text-gray-600">Simple forms tailored for each event</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Live Navigation</h4>
            <p className="text-sm text-gray-600">Find your way to event venues easily</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-teal-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Real-time Updates</h4>
            <p className="text-sm text-gray-600">Stay informed about last-minute changes</p>
          </div>
        </div>
      </main>

     <footer className="bg-gray-800 text-white py-8">
  <div className="container mx-auto px-4 text-center">
    <p className="mb-2">Kongu Engineering College Event Management System</p>
    <p className="text-sm text-gray-400">Perundurai, Erode, Tamil Nadu - 638060</p>
    <div className="mt-4">
      <a 
        href="/admin/login" 
        className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Admin Access
      </a>
    </div>
    <p className="text-sm text-gray-400 mt-4">
      For admin access, use: csd@kongu.edu, ece@kongu.edu, or cse@kongu.edu
    </p>
  </div>
</footer>
    </div>
  );
};

export default Home;