import Product from "./Product";

const ProductArea = () => {
  let products = [
    { title: "shirt", price: 2342 },
    { title: "pant", price: 5432 },
    { title: "shoes", price: 4342 },
  ];
  return (
    <>
      <h1>Product Area</h1>
      <div>
        {products.map((ele, index) => {
          return <Product title={ele.title} price={ele.price} />;
        })}
      </div>
    </>
  );
};

export default ProductArea;
