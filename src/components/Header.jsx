import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';

import logo from "../assets/zenflow.svg"

const Header = ({ isLoggedIn = false, userRole = 'Customer' }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="ZenFlow logo" className="w-10 h-10 rounded-xl shadow" />
          {/* <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-black text-xl">Z</div> */}
          <span className="text-2xl font-bold text-gray-900 tracking-tight">ZenFlow</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-teal-600 font-medium">Home</Link>
          <Link to="/catalog" className="text-gray-600 hover:text-teal-600 font-medium">Find Therapists</Link>
          <Link to="/about" className="text-gray-600 hover:text-teal-600 font-medium">About Us</Link>
          
          <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <Link to={`/${userRole.toLowerCase()}/dashboard`} className="flex items-center gap-2 text-gray-700 font-semibold bg-gray-50 px-4 py-2 rounded-lg hover:bg-gray-200 transition">
                <User size={18} />
                Dashboard
              </Link>
              <button className="text-gray-400 hover:text-red-500 transition">
                <LogOut size={20} className='cursor-pointer' />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="px-5 py-2.5 text-teal-600 font-bold hover:bg-teal-50 rounded-xl transition">
                Login
              </Link>
              <Link to="/register" className="px-6 py-2.5 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 shadow-lg shadow-teal-100 transition">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 p-6 space-y-4 shadow-xl">
          <Link to="/" className="block text-lg font-medium text-gray-600">Home</Link>
          <Link to="/catalog" className="block text-lg font-medium text-gray-600">Find Therapists</Link>
          <Link to="/about" className="block text-lg font-medium text-gray-600">About Us</Link>
          {!isLoggedIn ? (
            <div className="flex flex-col gap-3 pt-4">
              <Link to="/login" className="w-full py-3 text-center border border-teal-600 text-teal-600 rounded-xl font-bold">Login</Link>
              <Link to="/login" className="w-full py-3 text-center bg-teal-600 text-white rounded-xl font-bold">Register</Link>
            </div>
          ) : (
            <Link to="/dashboard" className="block text-lg font-medium text-teal-600">My Dashboard</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Header;