import React, { useState } from 'react';
import { CartProvider } from './context/CartContext.jsx';
import { WishlistProvider } from './context/WhishlistContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import AuthModal from './components/AuthModel.jsx';
import HomePage from './pages/Homepage.jsx';
import ShopPage from './pages/Shoppage.jsx';
import ProductDetailPage from './pages/Productdetailpage.jsx';
import CartPage from './pages/Cartpage.jsx';
import WishlistPage from './pages/Whislistpage.jsx';
import CheckoutPage from './pages/Checkoutpage.jsx';
import OrderSuccessPage from './pages/Ordersuccespage.jsx';
import AboutPage from './pages/Aboutpage.jsx';
import NotFoundPage from './pages/NotFoundpage.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            addToast={addToast}
          />
        );
      case 'shop':
        return (
          <ShopPage
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            addToast={addToast}
          />
        );
      case 'product':
        return selectedProduct ? (
          <ProductDetailPage
            selectedProduct={selectedProduct}
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            addToast={addToast}
          />
        ) : (
          <NotFoundPage setCurrentPage={setCurrentPage} />
        );
      case 'cart':
        return (
          <CartPage
            setCurrentPage={setCurrentPage}
            addToast={addToast}
          />
        );
      case 'wishlist':
        return (
          <WishlistPage
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            addToast={addToast}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            setCurrentPage={setCurrentPage}
            addToast={addToast}
          />
        );
      case 'order-success':
        return <OrderSuccessPage setCurrentPage={setCurrentPage} />;
      case 'about':
      case 'contact':
        return <AboutPage />;
      default:
        return <NotFoundPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white transition-colors duration-300">
              <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

              <main className="flex-grow">
                {renderPage()}
              </main>

              <Footer />

              {/* Toast Notifications */}
              <div className="fixed bottom-4 right-4 space-y-2 z-50">
                {toasts.map((toast) => (
                  <Toast
                    key={toast.id}
                    message={toast.message}
                    type={toast.type}
                  />
                ))}
              </div>

              {/* Auth Modal */}
              <AuthModal />
            </div>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
