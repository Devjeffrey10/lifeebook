import React, { useState } from 'react';
import { Minus, Plus, Trash2, Tag, CreditCard, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockCoupons } from '../data/mockData';

interface CartProps {
  onNavigate: (page: string) => void;
}

const Cart: React.FC<CartProps> = ({ onNavigate }) => {
  const { 
    isDarkMode, 
    cartItems, 
    updateCartQuantity, 
    removeFromCart, 
    clearCart, 
    appliedCoupon, 
    applyCoupon, 
    removeCoupon,
    user 
  } = useApp();
  
  const [couponCode, setCouponCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card' | 'paypal'>('card');

  const subtotal = cartItems.reduce((total, item) => total + (item.ebook.price * item.quantity), 0);
  const discount = appliedCoupon 
    ? appliedCoupon.type === 'percentage' 
      ? subtotal * (appliedCoupon.discount / 100)
      : appliedCoupon.discount
    : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    const coupon = mockCoupons.find(c => c.code === couponCode.toUpperCase());
    if (coupon) {
      if (coupon.minValue && subtotal < coupon.minValue) {
        alert(`Este cupom requer um valor mínimo de R$ ${coupon.minValue.toFixed(2)}`);
        return;
      }
      applyCoupon(coupon);
      setCouponCode('');
    } else {
      alert('Cupom inválido');
    }
  };

  const handleCheckout = () => {
    if (!user) {
      onNavigate('login');
      return;
    }
    
    // Mock checkout
    alert('Compra realizada com sucesso! E-books adicionados à sua biblioteca.');
    clearCart();
    onNavigate('profile');
  };

  if (cartItems.length === 0) {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className={`text-6xl mb-4 ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>
              🛒
            </div>
            <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Seu carrinho está vazio
            </h2>
            <p className={`text-lg mb-8 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Adicione alguns e-books ao seu carrinho para continuar
            </p>
            <button
              onClick={() => onNavigate('catalog')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors duration-200"
            >
              Explorar Catálogo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className={`text-3xl font-bold mb-8 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Carrinho de Compras
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className={`rounded-lg shadow-md ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Itens ({cartItems.reduce((total, item) => total + item.quantity, 0)})
                  </h2>
                  <button
                    onClick={clearCart}
                    className={`text-sm hover:underline ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                  >
                    Limpar carrinho
                  </button>
                </div>

                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.ebook.id} className={`flex space-x-4 p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <img
                        src={item.ebook.cover}
                        alt={item.ebook.title}
                        className="w-20 h-28 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {item.ebook.title}
                        </h3>
                        <p className={`text-sm mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          por {item.ebook.author}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => updateCartQuantity(item.ebook.id, item.quantity - 1)}
                              className={`p-1 rounded-full hover:bg-gray-200 ${isDarkMode ? 'hover:bg-gray-600 text-gray-300' : 'text-gray-600'}`}
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className={`px-3 py-1 rounded ${isDarkMode ? 'bg-gray-600 text-white' : 'bg-white text-gray-900'}`}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.ebook.id, item.quantity + 1)}
                              className={`p-1 rounded-full hover:bg-gray-200 ${isDarkMode ? 'hover:bg-gray-600 text-gray-300' : 'text-gray-600'}`}
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                              R$ {(item.ebook.price * item.quantity).toFixed(2)}
                            </span>
                            <button
                              onClick={() => removeFromCart(item.ebook.id)}
                              className="text-red-500 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Coupon */}
            <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Cupom de Desconto
              </h3>
              <div className="flex space-x-2 mb-4">
                <input
                  type="text"
                  placeholder="Código do cupom"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center space-x-2"
                >
                  <Tag className="h-4 w-4" />
                  <span>Aplicar</span>
                </button>
              </div>
              
              {appliedCoupon && (
                <div className="bg-green-100 border border-green-300 rounded-lg p-3 flex items-center justify-between">
                  <span className="text-green-800 text-sm">
                    Cupom {appliedCoupon.code} aplicado
                  </span>
                  <button
                    onClick={removeCoupon}
                    className="text-green-600 hover:text-green-700 text-sm"
                  >
                    Remover
                  </button>
                </div>
              )}
              
              <div className="text-xs text-gray-500 mt-2">
                Cupons disponíveis: WELCOME10, SAVE20
              </div>
            </div>

            {/* Payment Method */}
            <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Forma de Pagamento
              </h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'card')}
                    className="text-blue-600"
                  />
                  <CreditCard className="h-5 w-5 text-gray-500" />
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    Cartão de Crédito
                  </span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="pix"
                    checked={paymentMethod === 'pix'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'pix')}
                    className="text-blue-600"
                  />
                  <Smartphone className="h-5 w-5 text-green-500" />
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    PIX
                  </span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'paypal')}
                    className="text-blue-600"
                  />
                  <div className="w-5 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                    PP
                  </div>
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    PayPal
                  </span>
                </label>
              </div>
            </div>

            {/* Order Summary */}
            <div className={`rounded-lg shadow-md p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                Resumo do Pedido
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                    Subtotal
                  </span>
                  <span className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                    R$ {subtotal.toFixed(2)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Desconto</span>
                    <span>-R$ {discount.toFixed(2)}</span>
                  </div>
                )}
                <div className={`border-t pt-3 flex justify-between text-lg font-bold ${isDarkMode ? 'border-gray-600 text-white' : 'border-gray-200 text-gray-900'}`}>
                  <span>Total</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>
              
              <button
                onClick={handleCheckout}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium text-lg transition-colors duration-200 mt-6"
              >
                Finalizar Compra
              </button>
              
              <p className={`text-xs text-center mt-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Pagamento 100% seguro e protegido
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;