import React, { useEffect, useState } from "react";

const Products = () => {
  let [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products/1")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    console.log(products);
  }, [products]);
  return <div></div>;
};

export default Products;
