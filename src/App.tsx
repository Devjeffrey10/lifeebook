import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login';
import Cart from './pages/Cart';
import { Ebook } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Ebook | null>(null);

  const navigate = (page: string, data?: any) => {
    setCurrentPage(page);
    if (data) {
      setSelectedProduct(data);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'catalog':
      case 'promotions':
        return <Catalog onNavigate={navigate} />;
      case 'product':
        return selectedProduct ? (
          <ProductDetail ebook={selectedProduct} onNavigate={navigate} />
        ) : (
          <Home onNavigate={navigate} />
        );
      case 'login':
      case 'register':
        return <Login onNavigate={navigate} />;
      case 'cart':
        return <Cart onNavigate={navigate} />;
      case 'favorites':
        return <Catalog onNavigate={navigate} />;
      case 'profile':
        return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Minha Biblioteca</h2>
            <p className="text-gray-600 dark:text-gray-400">Em desenvolvimento...</p>
          </div>
        </div>;
      case 'about':
        return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Sobre Nós</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              A Life Ebooks é sua livraria digital completa, dedicada a levar conhecimento e transformação 
              através dos melhores e-books do mercado. Nossa missão é democratizar o acesso ao conhecimento, 
              oferecendo títulos de qualidade a preços acessíveis.
            </p>
          </div>
        </div>;
      case 'contact':
        return <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Contato</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-400">
              <p>📧 contato@lifeebooks.com</p>
              <p>📱 (11) 9999-9999</p>
              <p>🕒 Segunda à Sexta: 9h às 18h</p>
            </div>
          </div>
        </div>;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen">
        <Header currentPage={currentPage} onNavigate={navigate} />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </AppProvider>
  );
}

export default App;