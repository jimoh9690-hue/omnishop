import React, { useState } from 'react';
import useStore from '../store/useStore';
import { ClipboardCopyIcon } from './icons';

interface CheckoutViewProps {
  onOrderPlaced: () => void;
}

const CheckoutView: React.FC<CheckoutViewProps> = ({ onOrderPlaced }) => {
  const { cart, getCartTotal, placeOrder } = useStore();
  const total = getCartTotal();
  const [copied, setCopied] = useState<'number' | 'name' | null>(null);

  const handleCopy = (text: string, type: 'number' | 'name') => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
      alert('Failed to copy text. Please copy manually.');
    });
  };

  const account = {
    number: '8109209825',
    name: 'Jimoh Muibat Omoshale',
  };

  const handlePlaceOrder = () => {
    placeOrder();
    alert('Thank you! Your order has been confirmed and is now processing. You will be notified once it ships.');
    onOrderPlaced();
  };

  if (cart.length === 0) {
    return (
      <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Nothing to Checkout</h2>
        <p className="text-gray-600 dark:text-gray-400">Your cart is empty. Please add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">Order Summary</h2>
        <div className="space-y-3">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity}</p>
              </div>
              <p className="font-medium">₦{(item.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>₦{total.toLocaleString()}</span>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Payment Instructions</h2>
        <div className="bg-indigo-50 dark:bg-gray-700 p-4 rounded-lg space-y-3">
            <p className="font-semibold text-lg text-gray-800 dark:text-gray-100">Please make payment to the account below:</p>
            <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">Bank:</p>
                <p className="text-xl font-mono">Palmpay</p>
            </div>
            <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">Account Number:</p>
                <div className="flex items-center gap-2">
                    <p className="text-xl font-mono">{account.number}</p>
                    <button
                        onClick={() => handleCopy(account.number, 'number')}
                        className="p-1 rounded-md text-gray-500 hover:text-indigo-500 hover:bg-gray-100 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        aria-label="Copy account number"
                    >
                        {copied === 'number' ? (
                            <span className="text-sm text-indigo-600 font-semibold">Copied!</span>
                        ) : (
                            <ClipboardCopyIcon className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>
            <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">Account Name:</p>
                <div className="flex items-center gap-2">
                    <p className="text-xl font-mono">{account.name}</p>
                     <button
                        onClick={() => handleCopy(account.name, 'name')}
                        className="p-1 rounded-md text-gray-500 hover:text-indigo-500 hover:bg-gray-100 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        aria-label="Copy account name"
                    >
                        {copied === 'name' ? (
                            <span className="text-sm text-indigo-600 font-semibold">Copied!</span>
                        ) : (
                            <ClipboardCopyIcon className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>
             <p className="text-sm text-red-600 dark:text-red-400 font-semibold pt-2">
                Important: Please transfer the exact total amount of ₦{total.toLocaleString()} to confirm your order.
            </p>
        </div>
        <button
          onClick={handlePlaceOrder}
          className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-all duration-300 shadow-lg"
        >
          I Have Paid, Confirm Order
        </button>
      </div>
    </div>
  );
};

export default CheckoutView;