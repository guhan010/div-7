import React from "react";

const Product = (props) => {
  return (
    <div>
      <h3>{props.title}</h3>
      <h4>{props.price}</h4>
    </div>
  );
};

export default Product;
