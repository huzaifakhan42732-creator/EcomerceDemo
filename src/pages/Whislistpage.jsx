import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WhishlistContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

const WishlistPage = ({ setCurrentPage, setSelectedProduct, addToast }) => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <Heart size={64} className="mx-auto text-gray-300 dark:text-gray-700 mb-4" />
          <h1 className="text-2xl font-bold mb-2">Your Wishlist is Empty</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Save your favorite items to your wishlist
          </p>
          <button
            onClick={() => setCurrentPage('shop')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">My Wishlist ({wishlist.length})</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              {/* Image */}
              <div className="relative h-64 bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-sm font-semibold line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center mt-2 space-x-1">
                  <div className="flex text-yellow-400">
                    {[...Array(Math.floor(product.rating))].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-600 dark:text-gray-400">
                    ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center mt-3 space-x-2">
                  <span className="text-lg font-bold">${product.price}</span>
                </div>

                <button
                  onClick={() => {
                    addToCart(product);
                    addToast('Added to cart');
                  }}
                  className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition font-medium text-xs"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => {
                    toggleWishlist(product);
                    addToast('Removed from wishlist');
                  }}
                  className="w-full mt-2 border border-red-500 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 py-2 rounded-lg transition font-medium text-xs"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;