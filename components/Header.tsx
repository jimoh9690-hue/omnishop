
import React from 'react';
import useStore from '../store/useStore';
import { ShoppingCartIcon, UserCircleIcon, LogoutIcon, PencilAltIcon } from './icons';
import { View } from '../types';

interface HeaderProps {
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ setView }) => {
  const { cart, currentUser, logout } = useStore();
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const isAdmin = currentUser?.role === 'admin';

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <h1 
          className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white cursor-pointer"
          onClick={() => setView(View.Home)}
        >
          Omni<span className="text-indigo-500">Shop</span>
        </h1>
        <nav className="flex items-center space-x-2 md:space-x-4">
          <a href="#" onClick={(e) => { e.preventDefault(); setView(View.Home); }} className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition hidden sm:inline">Home</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setView(View.OrderHistory); }} className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition">Orders</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setView(View.Reviews); }} className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition flex items-center gap-1">
            <PencilAltIcon className="h-4 w-4" /> Reviews
          </a>
            <button onClick={() => setView(View.Cart)} className="relative text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition">
              <ShoppingCartIcon className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          
          {isAdmin && (
            <button onClick={() => setView(View.Admin)} className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition" title="Admin Panel">
              <UserCircleIcon className="h-7 w-7 text-indigo-500" />
            </button>
          )}

          <div className="flex items-center space-x-2 border-l border-gray-200 dark:border-gray-700 pl-2 md:pl-4">
              <span className="text-sm text-gray-600 dark:text-gray-300 hidden md:block">
                {currentUser?.email.split('@')[0]}
              </span>
              <button onClick={logout} className="text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition" title="Logout">
                  <LogoutIcon className="h-6 w-6" />
              </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
