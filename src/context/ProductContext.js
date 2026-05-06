import React, { createContext, useState, useContext } from "react";
import { Alert } from "react-native";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const addProduct = (newProduct) => {
    if (products.length >= 5) {
      Alert.alert(
        "Limit Reached",
        "You have reached the maximum limit of 5 products.",
        [{ text: "OK" }],
      );
      return false;
    }
    setProducts([...products, { ...newProduct, id: Date.now().toString() }]);
    return true;
  };

  return (
    <ProductContext.Provider value={{ products, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
