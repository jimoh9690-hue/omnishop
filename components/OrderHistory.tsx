
import React from 'react';
import useStore from '../store/useStore';

const OrderHistory: React.FC = () => {
  const { orders, currentUser } = useStore();
  const userOrders = orders.filter(order => order.userId === currentUser?.id);

  if (userOrders.length === 0) {
    return (
      <div className="text-center bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">No Order History</h2>
        <p className="text-gray-600 dark:text-gray-400">You haven't placed any orders yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 md:p-8 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">Your Orders</h2>
      <div className="space-y-8">
        {userOrders.map(order => (
          <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row justify-between items-start mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
              <div>
                <p className="font-bold text-lg">Order ID: {order.id}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Date: {new Date(order.date).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right mt-2 sm:mt-0">
                  <p className="font-bold text-xl">
                    Total: <span className="text-indigo-600 dark:text-indigo-400">₦{order.total.toLocaleString()}</span>
                  </p>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full mt-1 inline-block ${
                    order.status === 'Processing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                    order.status === 'Shipped' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }`}>{order.status}</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Items:</h4>
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-sm ml-4">
                  <span>{item.name} x {item.quantity}</span>
                  <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
