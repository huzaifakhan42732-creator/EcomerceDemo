import React, { useState } from 'react';
import { Star, Heart, Truck, Shield, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WhishlistContext.jsx';
import { PRODUCTS } from '../data/mockdata.jsx';

const ProductDetailPage = ({ selectedProduct, setCurrentPage, addToast, setSelectedProduct }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const inWishlist = isInWishlist(selectedProduct.id);
  const discountedPrice = selectedProduct.discount
    ? (selectedProduct.price * (1 - selectedProduct.discount / 100)).toFixed(2)
    : selectedProduct.price;

  // Get related products
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.category === selectedProduct.category &&
      p.id !== selectedProduct.id
  ).slice(0, 4);

  // Image gallery (using same image for demo)
  const images = [
    selectedProduct.image,
    selectedProduct.image,
    selectedProduct.image,
  ];

  const handleAddToCart = () => {
    addToCart(selectedProduct);
    addToast('Added to cart successfully!');
    setQuantity(1);
  };

  const handleWishlist = () => {
    toggleWishlist(selectedProduct);
    addToast(
      inWishlist ? 'Removed from wishlist' : 'Added to wishlist'
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 mb-8 text-sm">
          <button
            onClick={() => setCurrentPage('home')}
            className="text-gray-600 dark:text-gray-400 hover:text-blue-600"
          >
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => setCurrentPage('shop')}
            className="text-gray-600 dark:text-gray-400 hover:text-blue-600"
          >
            Shop
          </button>
          <span>/</span>
          <span className="text-gray-900 dark:text-white">
            {selectedProduct.name}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Image Gallery */}
          <div>
            <div className="relative bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden mb-4 h-96">
              <img
                src={images[selectedImage]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                    selectedImage === idx
                      ? 'border-blue-600'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-blue-600 dark:text-blue-400 text-sm font-semibold uppercase">
                  {selectedProduct.category}
                </p>
                <h1 className="text-3xl font-bold mt-2">{selectedProduct.name}</h1>
              </div>
              <button
                onClick={handleWishlist}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
              >
                <Heart
                  size={24}
                  fill={inWishlist ? '#ef4444' : 'none'}
                  color={inWishlist ? '#ef4444' : '#666'}
                />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(Math.floor(selectedProduct.rating))].map(
                  (_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill="currentColor"
                    />
                  )
                )}
              </div>
              <span className="text-gray-600 dark:text-gray-400">
                ({selectedProduct.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold">
                  ${discountedPrice}
                </span>
                {selectedProduct.discount > 0 && (
                  <>
                    <span className="text-2xl text-gray-400 line-through">
                      ${selectedProduct.price}
                    </span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      Save {selectedProduct.discount}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <p
                className={`text-sm font-semibold ${
                  selectedProduct.stock > 5
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-orange-600 dark:text-orange-400'
                }`}
              >
                {selectedProduct.stock > 5
                  ? `${selectedProduct.stock} in stock`
                  : `Only ${selectedProduct.stock} left in stock`}
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              {selectedProduct.description}
            </p>

            {/* Details */}
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {selectedProduct.details.map((detail, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-700 dark:text-gray-300"
                  >
                    ✓ {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  −
                </button>
                <span className="px-4 py-2 font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={selectedProduct.stock === 0}
                className={`flex-1 font-bold py-2 rounded-lg transition ${
                  selectedProduct.stock === 0
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {selectedProduct.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>

            {/* Features */}
            <div className="space-y-3 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <Truck size={20} className="text-blue-600" />
                <span className="text-sm">Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield size={20} className="text-blue-600" />
                <span className="text-sm">2-year warranty included</span>
              </div>
              <div className="flex items-center space-x-3">
                <RotateCcw size={20} className="text-blue-600" />
                <span className="text-sm">30-day easy returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  setCurrentPage={setCurrentPage}
                  setSelectedProduct={setSelectedProduct}
                  addToast={addToast}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;