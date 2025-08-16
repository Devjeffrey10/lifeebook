import React from 'react';
import { ArrowRight, Star, TrendingUp, Award, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockEbooks } from '../data/mockData';
import EbookCard from '../components/EbookCard';
import { Ebook } from '../types';

interface HomeProps {
  onNavigate: (page: string, data?: any) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { isDarkMode } = useApp();

  const featuredBooks = mockEbooks.filter(book => book.bestseller).slice(0, 6);
  const promotionalBooks = mockEbooks.filter(book => book.onSale).slice(0, 4);

  const handleViewBook = (ebook: Ebook) => {
    onNavigate('product', ebook);
  };

  const stats = [
    { icon: Users, label: 'Clientes Satisfeitos', value: '50K+' },
    { icon: Star, label: 'Avaliação Média', value: '4.8' },
    { icon: Award, label: 'E-books Premium', value: '10K+' },
    { icon: TrendingUp, label: 'Vendas Este Mês', value: '25K+' },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-all duration-300`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
              Conhecimento ao seu
              <span className="block text-yellow-300">alcance</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Descubra milhares de e-books de qualidade, dos melhores autores do mundo.
              Transforme sua vida através da leitura digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => onNavigate('catalog')}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button 
                onClick={() => onNavigate('promotions')}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105"
              >
                Ver Promoções
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <div className="w-20 h-20 bg-yellow-300 rounded-full animate-pulse"></div>
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <div className="w-16 h-16 bg-blue-300 rounded-full animate-bounce"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-full mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className={`text-3xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              E-books Mais Vendidos
            </h2>
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Descubra os títulos que estão transformando a vida de milhares de leitores
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredBooks.map((book) => (
              <EbookCard 
                key={book.id} 
                ebook={book} 
                onViewDetails={handleViewBook}
              />
            ))}
          </div>

          <div className="text-center">
            <button 
              onClick={() => onNavigate('catalog')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium transition-all duration-200 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Ver Todo o Catálogo</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Promotional Section */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Promoções Especiais
            </h2>
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
              Aproveite os descontos imperdíveis em títulos selecionados
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {promotionalBooks.map((book) => (
              <EbookCard 
                key={book.id} 
                ebook={book} 
                onViewDetails={handleViewBook}
              />
            ))}
          </div>

          <div className="text-center">
            <button 
              onClick={() => onNavigate('promotions')}
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-medium transition-all duration-200 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Ver Todas as Promoções</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Comece Sua Jornada de Conhecimento Hoje
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Cadastre-se agora e ganhe 10% de desconto na primeira compra
          </p>
          <button 
            onClick={() => onNavigate('register')}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105"
          >
            Criar Conta Grátis
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;