import React from "react";
import OrderSumary from "./OrderSumary";
import { removeFrromCart, updateQuantity } from "../../redux/features/counter/counterSlice";
import { useDispatch } from "react-redux";

function CartModal({ products, isOpen, onClose }) {
  const dispatch = useDispatch();

  const handleQuantity = (type, id) => {
    const payload = { type, id };
    dispatch(updateQuantity(payload));
  };

  const handleRemoveButton =(e ,id)=>{
    e.preventDefault()
    dispatch(removeFrromCart({id}))
  }

  return (
    <div
      className={`fixed z-[1000] inset-0 bg-black bg-opacity-80 transition-opacity ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ transition: "opacity 300ms" }}
    >
      <div
        className={`fixed right-0 top-0 lg:w-1/3 md:w-1/2 w-full bg-white h-full overflow-auto transition-transform ${
          isOpen ? "translate-x-0 " : "translate-x-full"
        }`}
        style={{
          transition: `transform 300ms cubic-beziner(0.25 , 0.46 , 0.45 , 0.94)`,
        }}
      >
        <div className="p-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-semibold">Your Cart</h4>
            <button
              onClick={() => onClose()}
              className="text-grey-600 hover:text-grey-900"
            >
              <i className=" bg-black p-1 text-white ri-xrp-line"></i>
            </button>
          </div>
          {/*cart details */}
          <div className="cart-items">
            {products.length === 0 ? (
              <div>Your cart is empty</div>
            ) : (
              products.map((item, i) => (
                <div
                  key={i}
                  className="flex
                 flex-col md:flex-row md:items-center md:justify-between shadow-md md:p-5 p-2 mb-4"
                >
                  <div className="flex items-center">
                    <span className="mr-4 px-1 bg-primary text-white rounded-full">
                      0{i + 1}
                    </span>
                    <img
                      src={item.image}
                      alt=""
                      className="size-12 object-cover mr-4"
                    />
                    <div>
                      <h5 className="text-lg font-medium">{item.name}</h5>
                      <p className="text-grey-600 text-sm">
                        ${Number(item.price).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex flex-row md:justify-start justify-end items-center mt-2 ">
                      {/* <button
                        onClick={() => handleQuantity("decrement", item._id)}
                        className="size-6 flex items-center justify-center px-1.5 rounded-full bg-grey-200 text-grey-700 hover:bg-primary hover:text-white ml-8"
                      >
                        -
                      </button>
                      <span className="px-2 text-center mx-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleQuantity("increment", item._id)}
                        className="size-6 flex items-center justify-center px-1.5 rounded-full bg-grey-200 text-grey-700 hover:bg-primary hover:text-white "
                      >
                        +
                      </button> */}
                      <div className="ml-5">
                        <button onClick={(e)=> handleRemoveButton(e,item._id)} className="text-red-500 hover:text-red-800 mr-4 ">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {products.length > 0 && <OrderSumary />}
        </div>
      </div>
    </div>
  );
}

export default CartModal;
