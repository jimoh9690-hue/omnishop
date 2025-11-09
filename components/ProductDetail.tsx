
import React from 'react';
import { Product } from '../types';
import useStore from '../store/useStore';
import { ShoppingCartIcon } from './icons';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const { addToCart } = useStore();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 sm:p-6 md:p-8">
      <button onClick={onBack} className="mb-6 text-indigo-500 hover:underline">
        &larr; Back to Products
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img 
            className="w-full h-auto rounded-lg object-cover aspect-square" 
            src={product.imageUrl} 
            alt={product.name} 
          />
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">{product.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{product.description}</p>
          <div className="flex items-center justify-between mb-6">
            <p className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">₦{product.price.toLocaleString()}</p>
          </div>
          <button 
            onClick={() => addToCart(product)}
            className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <ShoppingCartIcon className="h-6 w-6 mr-2" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
