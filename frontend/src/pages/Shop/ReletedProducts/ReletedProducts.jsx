import React from "react";
// import "./ReletedProducts.css";

// import data_product from "../Assets/data";
// import Items from "../items/Items";
import { useFetchRelatedProductsQuery } from "../../../redux/features/products/productApi";
import { useDispatch } from "react-redux";
import Productcard from "../Productcard";

export default function ReletedProducts({ id }) {
  console.log(id);
  const dispatch = useDispatch();
  const { data, error, isLoading } = useFetchRelatedProductsQuery(id);
  console.log(data);
  const products = data || [];
  console.log(products);
  if (isLoading) return <p>Loading ...</p>;
  if (error) return <p>Error Loading product details</p>;
  return (
    <>
      <section className="section__continer product__container">
        <h2 className="section__header">Related products:</h2>
        {/* <p className="section__subheader mb-12">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi dolorem
        accusantium nostrum nemo a voluptas sequi quas totam ratione quaerat.
      </p> */}
        {/* <div className="ReletedProducts">
          <h1>Related Products</h1>
          <hr /> */}
        {/* <div className=" pl-5 pr-5">  */}
        {/*releted-product-items*/}
        <div className=" m-5 mt-12">
          {products?.map((item, i) => {
            // <div key={i}>
            console.log(item);
            return <Productcard products={[item]} />;
            // </div>
          })}
        </div>

        {/* </div> */}
        {/* </div> */}
      </section>
    </>
  );
}

// {/*

//     <section className="section__continer product__container">
//       <h2 className="section__header">WEBSITES:</h2>
//       {/* <p className="section__subheader mb-12">
//         Lorem, ipsum dolor sit amet consectetur adipisicing elit. Modi dolorem
//         accusantium nostrum nemo a voluptas sequi quas totam ratione quaerat.
//       </p> */}

//     </section>

// */}
