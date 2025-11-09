
import React from 'react';
import { Product } from '../types';
import useStore from '../store/useStore';
import { ShoppingCartIcon } from './icons';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  const { addToCart } = useStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
      onClick={onClick}
    >
      <div className="relative h-56 w-full">
        <img className="h-full w-full object-cover" src={product.imageUrl} alt={product.name} />
        <span className="absolute top-2 left-2 bg-indigo-500 text-white text-xs font-semibold px-2 py-1 rounded-full">{product.category}</span>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white truncate">{product.name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex-grow">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-indigo-500">₦{product.price.toLocaleString()}</p>
          <button 
            onClick={handleAddToCart} 
            className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-full p-2 hover:bg-indigo-500 hover:text-white transition-colors duration-300"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCartIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
