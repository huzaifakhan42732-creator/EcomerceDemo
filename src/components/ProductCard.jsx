import React from 'react';
import { Star, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WhishlistContext.jsx';

const ProductCard = ({ product, setCurrentPage, setSelectedProduct, addToast }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const inWishlist = isInWishlist(product.id);
  const discountedPrice = product.discount
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : product.price;

  const handleProductClick = () => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    addToast('Added to cart successfully!');
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product);
    addToast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div
      onClick={handleProductClick}
      className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative h-64 bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{product.discount}%
          </div>
        )}

        {/* Stock Status */}
        {product.stock <= 5 && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            Low Stock
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute bottom-3 right-3 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        >
          <Heart
            size={20}
            fill={inWishlist ? '#ef4444' : 'none'}
            color={inWishlist ? '#ef4444' : '#666'}
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          {product.category}
        </p>

        <h3 className="text-sm font-semibold mt-1 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mt-2 space-x-1">
          <div className="flex text-yellow-400">
            {[...Array(Math.floor(product.rating))].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" />
            ))}
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-400">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center mt-3 space-x-2">
          <span className="text-lg font-bold">${discountedPrice}</span>
          {product.discount > 0 && (
            <span className="text-sm text-gray-400 line-through">
              ${product.price}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`w-full mt-3 py-2 rounded-lg transition font-medium text-sm ${
            product.stock === 0
              ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;