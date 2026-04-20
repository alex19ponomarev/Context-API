import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { cartItems } = useContext(CartContext);
  return (
    <header>
      <h1>Магазин</h1>
      <div>Корзина: {cartItems.length} товаров</div>
    </header>
  );
};

export default Header;