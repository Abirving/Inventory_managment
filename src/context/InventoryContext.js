// Global inventory state container and actions for user, product, and transactions.
import React, { createContext, useCallback, useMemo, useState } from "react";

const InventoryContext = createContext(null);

const initialUser = {
  email: "",
  fullName: "",
};

const initialProduct = {
  sku: "",
  name: "",
  price: 0,
  quantity: 0,
};

function createUuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function InventoryProvider({ children }) {
  const [user, setUser] = useState(initialUser);
  const [product, setProduct] = useState(initialProduct);
  const [transactions, setTransactions] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  const registerUser = useCallback((payload) => {
    setUser(payload);
  }, []);

  const createProduct = useCallback(
    ({ sku, name, price, quantity }) => {
      if (!sku || !name || Number.isNaN(price) || price < 0) {
        throw new Error("Invalid product payload");
      }
      if (quantity < 0) {
        throw new Error("Quantity cannot be negative");
      }
      setProduct({
        sku,
        name,
        price,
        quantity,
      });
      setLastUpdated(new Date().toISOString());
    },
    [setProduct]
  );

  const appendTransaction = useCallback((type, amount) => {
    if (!product.sku) {
      throw new Error("Product must be created before adjusting stock");
    }
    if (amount <= 0) {
      throw new Error("Amount must be positive");
    }
    const transaction = {
      id: createUuid(),
      sku: product.sku,
      type,
      amount,
      timestamp: new Date().toISOString(),
    };
    setTransactions((current) => [transaction, ...current]);
    setLastUpdated(transaction.timestamp);
  }, [product.sku]);

  const incrementStock = useCallback(
    (amount = 1) => {
      const nextQuantity = product.quantity + amount;
      setProduct((current) => ({
        ...current,
        quantity: nextQuantity,
      }));
      appendTransaction("ADD", amount);
    },
    [product.quantity, appendTransaction]
  );

  const decrementStock = useCallback(
    (amount = 1) => {
      const nextQuantity = product.quantity - amount;
      if (nextQuantity < 0) {
        throw new Error("Quantity cannot be negative");
      }
      setProduct((current) => ({
        ...current,
        quantity: nextQuantity,
      }));
      appendTransaction("REMOVE", amount);
    },
    [product.quantity, appendTransaction]
  );

  const value = useMemo(
    () => ({
      user,
      product,
      transactions,
      lastUpdated,
      registerUser,
      createProduct,
      incrementStock,
      decrementStock,
    }),
    [
      user,
      product,
      transactions,
      lastUpdated,
      registerUser,
      createProduct,
      incrementStock,
      decrementStock,
    ]
  );

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventoryContext() {
  const context = React.useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventoryContext must be used within InventoryProvider");
  }
  return context;
}
