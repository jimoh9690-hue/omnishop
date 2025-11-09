import React, { useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { SparklesIcon, BellIcon, TrashIcon, PencilIcon, ImageIcon, SpinnerIcon } from './icons';
import { Product } from '../types';

interface Notification {
  type: 'success' | 'error';
  message: string;
}

const AdminView: React.FC = () => {
  const { 
    addProduct, 
    updateProduct, 
    generateDescription, 
    isGenerating, 
    generateImage,
    isGeneratingImage,
    products, 
    notifications, 
    reviews, 
    deleteProduct 
  } = useStore();
  
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'Clothing' | 'Electronics' | 'Beauty & Health'>('Clothing');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [notification, setNotification] = useState<Notification | null>(null);
  
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const isAiWorking = isGenerating || isGeneratingImage;

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
  };

  const clearImageSelection = (inputElement?: HTMLInputElement | null) => {
    setImagePreview(null);
    setImageUrl('');
    if (inputElement) {
      inputElement.value = '';
    }
  };
  
  const resetForm = () => {
    setName('');
    setPrice('');
    setDescription('');
    setCategory('Clothing');
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    clearImageSelection(fileInput);
    setEditingProduct(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const input = e.target;

    if (!file) {
      clearImageSelection();
      return;
    }

    if (!file.type.startsWith('image/')) {
      showNotification('error', 'Please upload a valid image file (e.g., JPG, PNG, GIF).');
      clearImageSelection(input);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setImagePreview(result);
      setImageUrl(result);
      showNotification('success', 'Image preview updated.');
    };
    reader.onerror = () => {
        console.error("There was an error reading the file.");
        showNotification('error', 'Sorry, there was an error reading that file. The file may be corrupted or in an unsupported format.');
        clearImageSelection(input);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateDescription = async () => {
    if (!name || !category) {
      showNotification('error', 'Please enter a product name and select a category first.');
      return;
    }
    
    const result = await generateDescription(name, category);
    
    if (result.startsWith("ERROR:")) {
      showNotification('error', result.substring(7));
    } else {
      setDescription(result);
      showNotification('success', 'AI description generated successfully!');
    }
  };

  const handleGenerateImage = async () => {
    if (!name || !category) {
      showNotification('error', 'Please enter a product name and select a category first.');
      return;
    }
    
    const base64Data = await generateImage(name, category);
    
    if (base64Data.startsWith("ERROR:")) {
      showNotification('error', base64Data.substring(7));
      // Clear the preview on error to avoid confusion with a stale image.
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      clearImageSelection(fileInput);
    } else {
      const dataUrl = `data:image/png;base64,${base64Data}`;
      setImageUrl(dataUrl);
      setImagePreview(dataUrl);
      showNotification('success', 'AI image generated and previewed successfully!');
    }
  };
  
  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(String(product.price));
    setDescription(product.description);
    setCategory(product.category);
    setImageUrl(product.imageUrl);
    setImagePreview(product.imageUrl);
    setNotification(null); // Clear previous notifications
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleCancelEdit = () => {
    setEditingProduct(null);
    resetForm();
    setNotification(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !description || !imageUrl || !category) {
      showNotification('error', 'Please fill out all fields and provide an image.');
      return;
    }

    const productData = {
      name,
      price: parseFloat(price),
      description,
      imageUrl,
      category,
    };

    if (editingProduct) {
        updateProduct({ ...productData, id: editingProduct.id });
        showNotification('success', 'Product updated successfully!');
    } else {
        addProduct(productData);
        showNotification('success', 'Product added successfully!');
    }
    resetForm();
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-white">
          {editingProduct ? 'Edit Product' : 'Add New Product'}
        </h2>
         {notification && (
            <div className={`p-4 mb-4 rounded-md text-sm ${notification.type === 'success' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                {notification.message}
            </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Product Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price (₦)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <option>Clothing</option>
              <option>Electronics</option>
              <option>Beauty & Health</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            <button type="button" onClick={handleGenerateDescription} disabled={isAiWorking} className="mt-2 w-full flex items-center justify-center gap-2 text-sm text-white bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 disabled:cursor-not-allowed px-3 py-2 rounded-md transition-colors">
              {isGenerating ? (
                <SpinnerIcon className="h-4 w-4 animate-spin" />
              ) : (
                <SparklesIcon className="h-4 w-4" />
              )}
              {isGenerating ? 'Generating...' : 'Generate with AI'}
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Product Image</label>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
            <button type="button" onClick={handleGenerateImage} disabled={isAiWorking} className="mt-2 w-full flex items-center justify-center gap-2 text-sm text-white bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 disabled:cursor-not-allowed px-3 py-2 rounded-md transition-colors">
              {isGeneratingImage ? (
                <SpinnerIcon className="h-4 w-4 animate-spin" />
              ) : (
                <ImageIcon className="h-4 w-4" />
              )}
              {isGeneratingImage ? 'Generating...' : 'Generate Image with AI'}
            </button>
            {imagePreview && <img src={imagePreview} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-md" />}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg">
                {editingProduct ? 'Update Product' : 'Add Product'}
            </button>
            {editingProduct && (
                <button type="button" onClick={handleCancelEdit} className="w-full sm:w-auto bg-gray-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors shadow-lg">
                    Cancel Edit
                </button>
            )}
          </div>
        </form>
      </div>
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl flex flex-col">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Admin Dashboard</h2>
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">Notifications & Contact</h3>
          <p className="text-sm">Payments will notify: <a href="mailto:jimoh9690@gmail.com" className="text-indigo-500 hover:underline">jimoh9690@gmail.com</a></p>
          <p className="text-sm">Admin Contact: <a href="tel:08109209825" className="text-indigo-500 hover:underline">08109209825</a></p>
        </div>
        
        <div className="mb-6">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2"><BellIcon className="h-6 w-6 text-indigo-500"/> Recent Activity</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2 bg-gray-50 dark:bg-gray-900/50 p-3 rounded-md border dark:border-gray-700">
                {notifications.length > 0 ? notifications.map((note, index) => (
                    <p key={index} className="text-sm text-gray-700 dark:text-gray-300">{note}</p>
                )) : <p className="text-sm text-gray-500 dark:text-gray-400">No new notifications.</p>}
            </div>
        </div>
        
        <div className="flex-grow flex flex-col min-h-0">
          <div className="flex-grow overflow-y-auto pr-2">
            <h3 className="text-xl font-bold mb-3">Product List</h3>
            <div className="space-y-3 mb-6">
              {products.map(p => (
                  <div key={p.id} className="flex items-center justify-between gap-4 p-2 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-4 flex-grow min-w-0">
                      <img src={p.imageUrl} alt={p.name} className="w-12 h-12 object-cover rounded-md flex-shrink-0" />
                      <div className="flex-grow min-w-0">
                          <p className="font-semibold truncate">{p.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">₦{p.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                            onClick={() => handleEditClick(p)}
                            className="text-gray-400 hover:text-indigo-500 transition-colors p-1"
                            aria-label={`Edit ${p.name}`}
                        >
                            <PencilIcon className="h-5 w-5" />
                        </button>
                        <button
                            onClick={() => {
                                if (window.confirm(`Are you sure you want to delete "${p.name}"?`)) {
                                    deleteProduct(p.id);
                                }
                            }}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                            aria-label={`Delete ${p.name}`}
                        >
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    </div>
                  </div>
              ))}
            </div>
            
            <h3 className="text-xl font-bold mb-3">App Reviews</h3>
            <div className="space-y-3">
              {reviews.length > 0 ? reviews.map(review => (
                <div key={review.id} className="p-3 bg-gray-50 dark:bg-gray-900/50 rounded-md border dark:border-gray-700">
                  <p className="text-sm text-gray-800 dark:text-gray-200">"{review.text}"</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-right mt-1">- {review.userName}</p>
                </div>
              )) : <p className="text-sm text-gray-500 dark:text-gray-400">No reviews submitted yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminView;