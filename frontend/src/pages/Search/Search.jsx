import React, { useState } from "react";

import productData from "../../data/products.json";
import Productcard from "../Shop/Productcard";

function Search() {
  const [searchQurey, setsearchQurey] = useState("");
  const [filteredProducts, setfilteredProducts] = useState(productData);

  const HandleSearch = () => {
    const qurey = searchQurey.toLowerCase();

    const filterd = productData.filter(
      (produt) =>
        produt.name.toLowerCase().includes(qurey) ||
        produt.description.toLocaleLowerCase().includes(qurey)
    );

    setfilteredProducts(filterd);
  };

  return (
    <>
      {/* <section className="section__container bg-primary-light">
        <h2 className="section__header capitalize">search page</h2>
        <p className="section__subheader">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste,
          perspiciatis?
        </p>
      </section> */}
      <section className="section__container">
        <div className="w-full mb-12 flex flex-col md:flex-row items-center justify-center gap-4 ">
        <input
          type="text"
          placeholder="search products"
          value={searchQurey}
          onChange={(e) => {
            setsearchQurey(e.target.value);
          }}
          className="search-bar w-full max-w-4xl p-2 border rounded"
        />
        <button
          onClick={HandleSearch}
          className="search-button w-full md:w-auto py-2 px-8 bg-primary text-white rounded"
        >
          SEarch
        </button>
        </div>
        <Productcard products={filteredProducts} />
      </section>
    </>
  );
}

export default Search;
