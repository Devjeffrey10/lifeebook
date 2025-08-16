import React from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import { Ebook } from '../types';
import { useApp } from '../context/AppContext';

interface EbookCardProps {
  ebook: Ebook;
  onViewDetails: (ebook: Ebook) => void;
}

const EbookCard: React.FC<EbookCardProps> = ({ ebook, onViewDetails }) => {
  const { isDarkMode, addToCart, addToFavorites, removeFromFavorites, favorites } = useApp();
  const isFavorite = favorites.includes(ebook.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      removeFromFavorites(ebook.id);
    } else {
      addToFavorites(ebook.id);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(ebook);
  };

  return (
    <div 
      className={`group cursor-pointer rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}
      onClick={() => onViewDetails(ebook)}
    >
      <div className="relative overflow-hidden rounded-t-lg">
        <img 
          src={ebook.cover} 
          alt={ebook.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col space-y-1">
          {ebook.bestseller && (
            <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              Bestseller
            </span>
          )}
          {ebook.onSale && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              Promoção
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleFavorite();
          }}
          className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 ${
            isFavorite 
              ? 'bg-red-500 text-white' 
              : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handleAddToCart}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Adicionar ao Carrinho</span>
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <h3 className={`text-lg font-semibold mb-1 line-clamp-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {ebook.title}
          </h3>
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            por {ebook.author}
          </p>
        </div>

        <div className="flex items-center mb-3">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {ebook.rating}
            </span>
          </div>
          <span className={`text-sm ml-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            ({ebook.reviews} avaliações)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              R$ {ebook.price.toFixed(2)}
            </span>
            {ebook.originalPrice && (
              <span className={`text-sm line-through ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                R$ {ebook.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <span className={`text-xs px-2 py-1 rounded-full ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
            {ebook.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EbookCard;