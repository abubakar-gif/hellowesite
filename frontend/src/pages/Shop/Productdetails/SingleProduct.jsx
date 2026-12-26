import React from "react";
import { Link, useParams } from "react-router-dom";
// import RattingStars from "../../../components/RattingStars";
import { useDispatch } from "react-redux";
import { useFechProductByIdQuery } from "../../../redux/features/products/productApi";
import { addToCart } from "../../../redux/features/counter/counterSlice";
import ReviewsCard from "../reviews/ReviewsCard";
 import ReletedProducts from "../ReletedProducts/ReletedProducts";

function SingleProduct() {
  const { id } = useParams();
  // console.log(id);

  const dispatch = useDispatch();
  const { data, error, isLoading } = useFechProductByIdQuery(id);
   console.log(data);

  const SingleProduct = data?.product || {};
  const productReviews = data?.reviews || [];

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (isLoading) return <p>Loading ...</p>;
  if (error) return <p>Error Loading product details</p>;

  return (
    <>
      <section className="pl-10">
        {/* section__subheader  section__container bg-primary-light <h2 className="section__header capitalize">single product Page</h2> */}
        <div className=" space-x-2">
          <span className="hover:text-primary">
            <Link to="/">home</Link>
          </span>
          {/* <i className="ri-arrow-right-s-line"></i>
           <span className="hover:text-primary">
             <Link to="/shop">shop</Link>
           </span>  */}
          <i className="ri-arrow-right-s-line"></i>
          <span className="hover:text-primary">{SingleProduct.name}</span>
        </div>
      </section>

      <section className="section__container mt-8">
        <div className="flex flex-col items-center md:flex-row gap-8">
          <div className="md:w-1/2 w-full">
            <img
              className="rounded-md w-full h-auto"
              src={SingleProduct.image}
              alt=""
            />
          </div>

          <div className="  md:w-1/2 w-full">
            <h3 className="text-2xl font-semibold mb-4 ">
              {SingleProduct?.name}{" "}
                 <span className="nav__icon">
              <span className="  ml-3 pl-3 py-2 border-l-2 space-x-2s">
                <a href="https://www.youtube.com/">
                  <i className="ri-youtube-fill"></i>
                </a>
              </span>
            </span>
            </h3>
         
            <div className=" mb-4"></div>
            <p className="text-xl text-primary mb-4">
              ${SingleProduct.price}
              {SingleProduct?.oldPrice && (
                <s className="ml-2">${SingleProduct?.oldPrice}</s>
              )}
            </p>{" "}
            <p className="text-gray-400 mb-4">{SingleProduct?.description}</p>
            <div className="flex flex-col space-y-2">
              {/* <p>
               <strong>Category:</strong> {SingleProduct?.category}
             </p>
             <p>
               <strong>Color:</strong>{SingleProduct?.color}
             </p> */}
              {/* <div className="flex gap-1 items-center">
                 <strong>Rating</strong>
               <RattingStars rating={SingleProduct?.rating} />
             </div> */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(SingleProduct);
                }}
                className="mt-6 px-6 py-3 bg-primary text-white rounded-md"
              >
                Add to cart
              </button>
              
            </div>
          </div>
        </div>
      </section>

       {/* <section className="section__container mt-8">
         <ReviewsCard productReviews={productReviews}/>
       </section>  */}

      
         <ReletedProducts id={id}/>

    </>
  );
}

export default SingleProduct;
