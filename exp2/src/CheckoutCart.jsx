import React, { useContext } from "react";
import { CurrencyContext } from "./CurrencyContext";

const CheckoutCart = () => {
  const { formatPrice } = useContext(CurrencyContext);

  return (
    <div>
      <h2>Checkout Cart</h2>

      <p>Subtotal: {formatPrice(150)}</p>
    </div>
  );
};

export default CheckoutCart;