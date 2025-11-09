
import React from 'react';
import useStore from '../store/useStore';
import { TrashIcon, PlusIcon, MinusIcon } from './icons';

interface CartViewProps {
  onCheckout: () => void;
}

const CartView: React.FC<CartViewProps> = ({ onCheckout }) => {
  const { cart, removeFromCart, updateQuantity, getCartTotal } = useStore();
  const total = getCartTotal();

  if (cart.length === 0) {
    return (
      <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 dark:text-gray-400">Looks like you haven't added anything to your cart yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 md:p-8 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">Shopping Cart</h2>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center mb-4 sm:mb-0">
              <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded-md mr-4" />
              <div>
                <h3 className="font-semibold text-lg">{item.name}</h3>
                <p className="text-gray-500 dark:text-gray-400">₦{item.price.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2"><MinusIcon className="h-5 w-5" /></button>
                <span className="px-4 font-semibold">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2"><PlusIcon className="h-5 w-5" /></button>
              </div>
              <p className="font-bold w-24 text-right">₦{(item.price * item.quantity).toLocaleString()}</p>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                <TrashIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col sm:flex-row justify-between items-center">
        <div className="text-2xl font-bold mb-4 sm:mb-0">
          Total: <span className="text-indigo-600 dark:text-indigo-400">₦{total.toLocaleString()}</span>
        </div>
        <button 
          onClick={onCheckout}
          className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartView;
