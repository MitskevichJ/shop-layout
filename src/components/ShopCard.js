import React from 'react';

const ShopCard = ({ product }) => {
  return (
    <div className="shop-card">
      <div className="card-header">
        <h3 className="card-name">{product.name}</h3>
        <span className="card-color">{product.color}</span>
      </div>
      <div className="card-image">
        <img src={product.img} alt={product.name} />
      </div>
      <div className="card-footer">
        <span className="card-price">${product.price}</span>
        <button className="card-button">Add to cart</button>
      </div>
    </div>
  );
};

export default ShopCard;