import React from 'react';

const OrderSuccessPage = ({ setCurrentPage }) => {
  const orderNumber = 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase();
  const orderDate = new Date().toLocaleDateString();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
      <div className="text-center max-w-md">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">✓</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Thank you for your purchase. Your order has been received and will be processed soon.
        </p>

        {/* Order Details */}
        <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg mb-8">
          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Order Number
          </p>
          <p className="text-2xl font-bold mb-4">{orderNumber}</p>

          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Order Date
          </p>
          <p className="text-sm mb-4">{orderDate}</p>

          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
            Email Confirmation
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            A confirmation email has been sent to your inbox.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => setCurrentPage('home')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
          >
            Continue Shopping
          </button>
          <button className="w-full border border-gray-200 dark:border-gray-700 py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition font-medium">
            Track Order
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Need help? <a href="#" className="text-blue-600 hover:text-blue-700">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;