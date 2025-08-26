import React from 'react';

const ShopItem = ({ product }) => {
  return (
    <div className="shop-item">
      <div className="item-image">
        <img src={product.img} alt={product.name} />
      </div>
      <div className="item-details">
        <h3 className="item-name">{product.name}</h3>
        <span className="item-color">{product.color}</span>
      </div>
      <div className="item-price">${product.price}</div>
      <button className="item-button">Add to cart</button>
    </div>
  );
};

export default ShopItem;