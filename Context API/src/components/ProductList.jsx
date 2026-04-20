import React from 'react';
import ProductItem from './ProductItem';
import { products } from '../products';

const ProductList = () => {
  return (
    <div>
      {products.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;