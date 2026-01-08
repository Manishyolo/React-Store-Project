import React, { createContext, useEffect, useState } from "react";
import { getAllProducts } from "../api/Productapi.js";

export const Productcontext = createContext();

const ProductContext = ({ children }) => {
  const [Allproducts, setAllproducts] = useState([]);
  const getData = async () => {
    const data = await getAllProducts();

    setAllproducts(data.data);
  };

  useEffect(() => {
    getData();
  }, []);

  console.log(Allproducts);

  return (
    <Productcontext.Provider value={Allproducts}>{children}</Productcontext.Provider>
  );
};

export default ProductContext;
