import React, { useEffect, useState } from "react";
import ProductArea from "./components/ProductArea";

const App = () => {
  let [count, setCount] = useState(0);
  let [count2, setCount2] = useState(0);
  useEffect(() => {
    console.log(count);
  }, [count]);
  return (
    <div>
      <h3>count: {count}</h3>
      <button
        onClick={() => {
          setCount(count++);
        }}
      >
        Increase
      </button>
      <br />
      <h3>count 2: {count2}</h3>
      <button
        onClick={() => {
          setCount2(count2++);
        }}
      >
        Increase
      </button>
    </div>
  );
};

export default App;
