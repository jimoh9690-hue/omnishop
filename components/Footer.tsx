
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-gray-600 dark:text-gray-400">
        <div className="mb-2">
          <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200">Contact Us</h3>
          <p>Phone: <a href="tel:08109209825" className="text-indigo-500 hover:underline">08109209825</a></p>
          <p>Email: <a href="mailto:jimoh9690@gmail.com" className="text-indigo-500 hover:underline">jimoh9690@gmail.com</a></p>
        </div>
        <p>&copy; {new Date().getFullYear()} OmniShop. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
