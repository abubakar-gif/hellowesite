import React, { useEffect, useState } from "react";
import Categories from "../categories/Categories";
import productData from "../../data/products.json";
import Productcard from "./Productcard";
import ShopFltering from "./ShopFltering";
import { useFetchAllProductsQuery } from "../../redux/features/products/productApi";

const filters = {
  Categories: ["all", "accessories", "dress", "cosmetics"],
  Colors: ["all", "black", "red", "gold", "blue", "silver", "beige", "green"],
  priceRange: [
    { Label: "Under $50 ", min: 0, max: 50 },
    { Label: " $50 - $100 ", min: 50, max: 100 },
    { Label: " $100 - $200 ", min: 100, max: 200 },
    { Label: "$200 and above ", min: 200, max: Infinity },
  ],
};

function ShopPage() {
  const [filterstate, setfilterstate] = useState({
    Category: "all",
    Color: "all",
    priceRange: "",
  });

  const [currentPage, setcurrentPage] = useState(1);
  const [ProductsPerPage] = useState(8);

  const { Category, Color, priceRange } = filterstate;
  const [minPrice, maxPrice] = priceRange.split("-").map(Number);

  const {
    data: { products = [], totalPages, totalProducts } = {},
    error,
    isLoading,
  } = useFetchAllProductsQuery({
    category: Category !== "all" ? Category : "",
    color: Color !== "all" ? Color : "",
    minPrice: isNaN(minPrice) ? "" : minPrice,
    maxPrice: isNaN(maxPrice) ? "" : maxPrice,
    page: currentPage,
    limit: ProductsPerPage,
  });

  const clearfilters = () => {
    setfilterstate({
      Category: "all",
      Color: "all",
      priceRange: "",
    });
  };

  const handlePageChange =(pagerNumber)=>{
    if(pagerNumber > 0 && pagerNumber <= totalPages){
      setcurrentPage(pagerNumber)
    }
  }

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading products</div>;

  const startProduct = (currentPage - 1) * ProductsPerPage + 1;
  const endProduct = startProduct + products.length - 1;

  return (
    <>
      <section className="section__container bg-primary-light">
        <h2 className="section__header capitalize">shop Page</h2>
        <p className="section__subheader">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iste,
          perspiciatis?
        </p>
      </section>
      <section className="section__container">
        <div className="flex flex-col md:flex-row md:gap-12 gap-8">
          {/*left */}
          <ShopFltering
            filters={filters}
            filterstate={filterstate}
            setfilterstate={setfilterstate}
            clearfilters={clearfilters}
          />

          {/*right */}
          <div>
            <h3 className="text-xl font-medium mb-4">
             Showing {startProduct} to {endProduct} of {totalProducts} products
            </h3>
            <Productcard products={products} />

            <div className="mt-6 flex justify-center">
              <button
              disabled ={currentPage === 1} 
              onClick={()=> handlePageChange(currentPage-1)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md mr-2">
                Previous
              </button>

              {
                [...Array(totalPages)].map((_, i) => (
                  <button onClick={()=> handlePageChange(i+1)} key={i} className={`px-4 py-2 ${currentPage === i + 1 ? 'bg-blue-500 text-white ' : 'bg-gray-700'} rounded-md mx-1`}>{i +1}</button>
                ))
              }

              <button disabled={currentPage === totalPages} onClick={()=> handlePageChange(currentPage+1)} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md ml-2">Next</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ShopPage;
