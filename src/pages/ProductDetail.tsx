import React, { useState } from 'react';
import { Star, Heart, ShoppingCart, Download, Share2, ArrowLeft } from 'lucide-react';
import { Ebook, Review } from '../types';
import { useApp } from '../context/AppContext';
import { mockReviews } from '../data/mockData';

interface ProductDetailProps {
  ebook: Ebook;
  onNavigate: (page: string, data?: any) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ ebook, onNavigate }) => {
  const { isDarkMode, user, addToCart, addToFavorites, removeFromFavorites, favorites } = useApp();
  const [activeTab, setActiveTab] = useState('description');
  const isFavorite = favorites.includes(ebook.id);
  const isPurchased = user?.library.includes(ebook.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(ebook.id);
    } else {
      addToFavorites(ebook.id);
    }
  };

  const handleAddToCart = () => {
    addToCart(ebook);
  };

  const handlePurchase = () => {
    if (!user) {
      onNavigate('login');
      return;
    }
    // Mock purchase - in real app, this would process payment
    alert('Compra realizada com sucesso! E-book adicionado à sua biblioteca.');
  };

  const tabs = [
    { id: 'description', label: 'Descrição' },
    { id: 'author', label: 'Sobre o Autor' },
    { id: 'reviews', label: `Avaliações (${ebook.reviews})` },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => onNavigate('catalog')}
          className={`flex items-center space-x-2 mb-8 text-sm hover:text-blue-500 transition-colors ${
            isDarkMode ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar ao Catálogo</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Book Cover */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src={ebook.cover}
                alt={ebook.title}
                className="w-96 h-auto object-cover rounded-lg shadow-2xl"
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2">
                {ebook.bestseller && (
                  <span className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                    Bestseller
                  </span>
                )}
                {ebook.onSale && (
                  <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                    Promoção
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Book Details */}
          <div>
            <h1 className={`text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {ebook.title}
            </h1>
            
            <p className={`text-xl mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              por <span className="font-semibold">{ebook.author}</span>
            </p>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(ebook.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className={`text-lg font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                {ebook.rating}
              </span>
              <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                ({ebook.reviews} avaliações)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4 mb-8">
              <span className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                R$ {ebook.price.toFixed(2)}
              </span>
              {ebook.originalPrice && (
                <span className={`text-xl line-through ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  R$ {ebook.originalPrice.toFixed(2)}
                </span>
              )}
              {ebook.onSale && ebook.originalPrice && (
                <span className="bg-red-100 text-red-800 text-sm px-2 py-1 rounded-full font-medium">
                  {Math.round(((ebook.originalPrice - ebook.price) / ebook.originalPrice) * 100)}% OFF
                </span>
              )}
            </div>

            {/* Book Info */}
            <div className={`mb-8 p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Páginas:
                  </span>
                  <span className={`ml-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {ebook.pages}
                  </span>
                </div>
                <div>
                  <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Idioma:
                  </span>
                  <span className={`ml-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {ebook.language}
                  </span>
                </div>
                <div>
                  <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Categoria:
                  </span>
                  <span className={`ml-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {ebook.category}
                  </span>
                </div>
                <div>
                  <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Publicação:
                  </span>
                  <span className={`ml-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {new Date(ebook.publishDate).getFullYear()}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {isPurchased ? (
                <button className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2">
                  <Download className="h-5 w-5" />
                  <span>Baixar Agora</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={handlePurchase}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Comprar e Baixar Agora</span>
                  </button>
                  <button
                    onClick={handleAddToCart}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2 ${
                      isDarkMode
                        ? 'bg-gray-700 hover:bg-gray-600 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                    }`}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Carrinho</span>
                  </button>
                </>
              )}
              
              <button
                onClick={handleToggleFavorite}
                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2 ${
                  isFavorite
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                <span>{isFavorite ? 'Favorito' : 'Favoritar'}</span>
              </button>
              
              <button
                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2 ${
                  isDarkMode
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                <Share2 className="h-5 w-5" />
                <span>Compartilhar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : isDarkMode
                      ? 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className={`prose max-w-none ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <p className="text-lg leading-relaxed">{ebook.description}</p>
                <p className="mt-4">
                  Este e-book é uma leitura essencial para quem busca conhecimento e transformação pessoal.
                  Com uma abordagem prática e envolvente, o autor apresenta conceitos fundamentais de forma
                  acessível e aplicável ao dia a dia.
                </p>
              </div>
            )}

            {activeTab === 'author' && (
              <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                <div className="flex items-start space-x-6">
                  <div className="w-32 h-32 bg-gray-300 rounded-full flex items-center justify-center text-4xl font-bold text-white">
                    {ebook.author.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {ebook.author}
                    </h3>
                    <p className="text-lg leading-relaxed mb-4">
                      {ebook.author} é reconhecido mundialmente como uma das maiores autoridades em seu campo.
                      Com mais de uma década de experiência, tem ajudado milhares de pessoas a transformar
                      suas vidas através de seus ensinamentos práticos e inspiradores.
                    </p>
                    <p>
                      Autor de diversos bestsellers, suas obras são traduzidas para mais de 30 idiomas e
                      venderam milhões de cópias ao redor do mundo.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {mockReviews.map((review) => (
                  <div key={review.id} className={`p-6 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                          {review.userName.charAt(0)}
                        </div>
                        <div>
                          <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {review.userName}
                          </h4>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {new Date(review.date).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;