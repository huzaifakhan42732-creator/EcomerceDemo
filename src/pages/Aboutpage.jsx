import React, { useState } from 'react';

const AboutPage = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-8">About SHOP</h1>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Founded in 2020, SHOP has grown to become one of the most trusted online retailers for premium products. We started with a simple mission: to bring high-quality, carefully curated products to customers worldwide at reasonable prices.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Today, we serve thousands of happy customers and continue to expand our product selection and improve our services.
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Our mission remains the same: provide our customers with curated selections of the finest products from around the world at competitive prices, backed by exceptional customer service.
            </p>
          </div>

          {/* Image Placeholder */}
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl h-64 md:h-auto"></div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Quality */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl">
              <h3 className="font-bold text-lg mb-2">Quality First</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                We only stock products that meet our high standards for quality, durability, and performance. Every item is carefully selected.
              </p>
            </div>

            {/* Trust */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl">
              <h3 className="font-bold text-lg mb-2">Trust & Transparency</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Transparency and honesty are at the core of everything we do. We're committed to building lasting relationships with our customers.
              </p>
            </div>

            {/* Service */}
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl">
              <h3 className="font-bold text-lg mb-2">Exceptional Service</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Your satisfaction is our top priority. We're here to help with any questions and ensure a smooth shopping experience.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Why Choose SHOP?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="text-3xl font-bold text-blue-600 flex-shrink-0">✓</div>
              <div>
                <h3 className="font-semibold mb-2">Premium Selection</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Handpicked products from trusted brands and artisans
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl font-bold text-blue-600 flex-shrink-0">✓</div>
              <div>
                <h3 className="font-semibold mb-2">Competitive Pricing</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Best value for money without compromising on quality
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl font-bold text-blue-600 flex-shrink-0">✓</div>
              <div>
                <h3 className="font-semibold mb-2">Free Shipping</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Free shipping on orders over $50 within the US
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-3xl font-bold text-blue-600 flex-shrink-0">✓</div>
              <div>
                <h3 className="font-semibold mb-2">Easy Returns</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  30-day return policy with no questions asked
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="mb-6">Have a question or feedback? We'd love to hear from you.</p>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col md:flex-row justify-center gap-3">
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2 rounded-lg text-black focus:outline-none flex-1"
              required
            />
            <button
              type="submit"
              className="bg-white text-blue-600 font-bold px-6 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Send
            </button>
          </form>

          <div className="mt-6 text-sm text-blue-100">
            <p>Email: support@shop.com</p>
            <p>Phone: 1-800-SHOP-123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;