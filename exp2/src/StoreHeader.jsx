import React, { useContext } from "react";
import { CurrencyContext } from "./CurrencyContext";

const StoreHeader = () => {
  const { currency, changeCurrency } = useContext(CurrencyContext);

  const currencies = ["USD", "EUR", "GBP", "JPY"];

  return (
    <header>
      <h1>Global Store</h1>

      <div>
        {currencies.map((code) => (
          <button
            key={code}
            onClick={() => changeCurrency(code)}
            style={{
              fontWeight: currency === code ? "bold" : "normal",
              margin: "5px"
            }}
          >
            {code}
          </button>
        ))}
      </div>
    </header>
  );
};

export default StoreHeader;