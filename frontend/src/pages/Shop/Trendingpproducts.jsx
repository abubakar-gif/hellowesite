import React, { useState } from "react";
import Productcard from "./Productcard";

// import products from "../../data/products.json";
import { useFetchAllProductsQuery } from "../../redux/features/products/productApi";

function Trendingpproducts() {
  const [visbleProducts, setVisbleProducts] = useState(8);
  const lodemoreproducts = () => {
    setVisbleProducts((prevCount) => prevCount + 4);
  };

  const {
    data: { products = [] } = {},
    error,
    isLoading,
  } = useFetchAllProductsQuery({
    category: "",
    color: "",
    minPrice: "",
    maxPrice: "",
    page: "",
    limit: "",
  });

  console.log(products)

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;

  return (
    <section className="section__continer product__container">
      <h2 className="section__header">WEBSITES:</h2>
      {/* <p className="section__subheader mb-12">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi dolorem
        accusantium nostrum nemo a voluptas sequi quas totam ratione quaerat.
      </p> */}
      <div className=" m-5 mt-12">
        <Productcard products={products.slice(0, visbleProducts)} />
      </div>
      <div className="product__btn">
        {visbleProducts < products.length && (
          <button className="btn" onClick={lodemoreproducts}>
            Load More
          </button>
        )}
      </div>
    </section>
  );
}

export default Trendingpproducts;
