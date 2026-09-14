import React, { useContext } from "react";
import { CurrencyContext } from "./CurrencyContext";

const ProductList = () => {
  const { formatPrice } = useContext(CurrencyContext);

  return (
    <div>
      <h2>Product List</h2>

      <p>Wireless Headphones</p>
      <p>Price: {formatPrice(100)}</p>
    </div>
  );
};

export default ProductList;