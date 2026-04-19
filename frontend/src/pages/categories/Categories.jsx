import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import products from "../../data/products.json";
import Productcard from "../Shop/Productcard";

function Categories() {
  const { categoryName } = useParams();

  const [filteredProducts, setfilteredProducts] = useState([]);

  useEffect(() => {
    const filterd = products.filter(
      (product) => product.category === categoryName.toLocaleLowerCase()
    );

    setfilteredProducts(filterd);
  }, [categoryName]);

  useEffect(()=>{
window.scrollTo(0,0)
  })

  return (
    <>
      <section className="section__container bg-primary-light">
        <h2 className="section__header capitalize">{categoryName}</h2>
        <p className="section__subheader">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste,
          perspiciatis?
        </p>
      </section>

      <div className="section__container">
        <Productcard products={filteredProducts}/>
      </div>
    </>
  );
}

export default Categories;
