
import React, { useState } from 'react';
import useStore from '../store/useStore';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductListProps {
  onProductClick: (product: Product) => void;
}

const categories = ['All', 'Clothing', 'Electronics', 'Beauty & Health'];

const ProductList: React.FC<ProductListProps> = ({ onProductClick }) => {
  const { products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2 md:gap-4">
        {categories.map(category => (
          <button 
            key={category} 
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 text-sm md:text-base font-medium rounded-full transition-colors duration-300 ${
              selectedCategory === category 
              ? 'bg-indigo-600 text-white shadow-md' 
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onClick={() => onProductClick(product)} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
