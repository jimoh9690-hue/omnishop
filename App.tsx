
import React, { useState, useEffect } from 'react';
import useStore from './store/useStore';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import AdminView from './components/AdminView';
import Footer from './components/Footer';
import OrderHistory from './components/OrderHistory';
import LoginView from './components/LoginView';
import ReviewsView from './components/ReviewsView';
import { View, Product } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.Home);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { initializeProducts, currentUser } = useStore();

  useEffect(() => {
    initializeProducts();
  }, [initializeProducts]);

  useEffect(() => {
    // This effect handles redirection safely, preventing state updates during render.
    if (view === View.Admin && currentUser?.role !== 'admin') {
      setView(View.Home);
    }
  }, [view, currentUser]);

  if (!currentUser) {
    return <LoginView />;
  }

  const navigateTo = (newView: View) => {
    window.scrollTo(0, 0);
    setView(newView);
  };
  
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    navigateTo(View.ProductDetail);
  };

  const renderView = () => {
    switch (view) {
      case View.Home:
        return <ProductList onProductClick={handleProductClick} />;
      case View.ProductDetail:
        return selectedProduct ? <ProductDetail product={selectedProduct} onBack={() => navigateTo(View.Home)} /> : <ProductList onProductClick={handleProductClick} />;
      case View.Cart:
        return <CartView onCheckout={() => navigateTo(View.Checkout)} />;
      case View.Checkout:
        return <CheckoutView onOrderPlaced={() => navigateTo(View.OrderHistory)} />;
      case View.OrderHistory:
        return <OrderHistory />;
      case View.Reviews:
        return <ReviewsView />;
      case View.Admin:
        // The useEffect above handles redirection, so we can safely render AdminView or a fallback.
        return currentUser.role === 'admin' ? <AdminView /> : <ProductList onProductClick={handleProductClick} />;
      default:
        return <ProductList onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-800 dark:text-gray-200">
      <Header setView={navigateTo} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
