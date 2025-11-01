import React from "react";

const Products = ({ name, price, image, children }) => {
  return (
    <div className="card">
      <img src={image} alt="" />
      <div className="card-body">
        <h3>{name}</h3>
        <h4>{price}</h4>
        {children}
      </div>
    </div>
  );
};

export default Products;
