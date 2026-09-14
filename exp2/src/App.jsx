import React from "react";
import { CurrencyProvider } from "./CurrencyContext";
import StoreHeader from "./StoreHeader";
import ProductList from "./ProductList";
import CheckoutCart from "./CheckoutCart";

const App = () => {
  return (
    <CurrencyProvider>
      <StoreHeader />
      <ProductList />
      <CheckoutCart />
    </CurrencyProvider>
  );
};

export default App;