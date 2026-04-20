import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import CartModal from "../pages/Shop/CartModal";

import avertarImg from "../assets/avatar.png";
import { useLogoutUserMutation } from "../redux/features/auth/authApi";
import { logout } from "../redux/features/auth/authSlice";

const Navbar = () => {
  const products = useSelector((state) => state.cart.products);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const dispach = useDispatch();
  const { user } = useSelector((state) => state.auth);
  console.log(user);
  const [logoutUser] = useLogoutUserMutation();
  const navegate = useNavigate();

  //dropdown menus
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const handleDropDownToggle = () => {
    setIsDropDownOpen(!isDropDownOpen);
  };

  //admin dropdown menus
  const adminDropDownMenus = [
    { Label: "Dashboard", path: "/dashboard/admin" },
    { Label: "Mange Items", path: "/dashboard/manage-products" },
    { Label: "All orders", path: "/dashboard/manage-orders" },
    { Label: "Add new post", path: "/dashboard/add-new-post" },
  ];

  // user dropdown menus
  const userDropDownMenus = [
    { Label: "Dashboard", path: "/dashboard" },
    { Label: "Profile", path: "/dashboard/profile" },
    { Label: "Payments", path: "/dashboard/payments" },
    { Label: "Orders", path: "/dashboard/orders" },
  ];

  const dropdownMenus =
    user?.role === "admin" ? [...adminDropDownMenus] : [...userDropDownMenus];

  const handleLogOut = async () => {
    try {
      await logoutUser().unwrap();
      dispach(logout());
      navegate("/");
    } catch (error) {
      console.error("Failed to logout",error)
    }
  };
  return (
    <header className="fixed-nav-bar w-nav">
      <nav className="max-w-screen-2xl mx-auto px-4 flex justify-between items-center">
        {/* <ul className="nav__links">
          <li className="link">
            <Link to="/">Home</Link>
          </li>
          <li className="link">
            <Link to="/shop">shop</Link>
          </li>
          <li className="link">
            <Link to="/pages">pages</Link>
          </li>
          <li className="link">
            <Link to="/contect">contact</Link>
          </li>
        </ul> */}
        <div className="nav__logo">
          <Link to="/">Marlin</Link>
        </div>
        <div className="nav__icons relative">
          <span>
            <a href="https://www.youtube.com/">
              <i className="ri-youtube-fill"></i>
            </a>
          </span>
          <span>
            <Link to="/search">
              <i className="ri-search-line"></i>
            </Link>
          </span>

          <span>
            <button onClick={handleCartToggle} className="hover:text-primary">
              <i className="ri-shopping-bag-line"></i>
              <sup className="text-sm inline-block px-1.5 text-white rounded-full bg-primary text-center">
                {products.length}
              </sup>
            </button>
          </span>
          <span>
            {user ? (
              <>
                <img
                  onClick={handleDropDownToggle}
                  src={user?.profileImage || avertarImg}
                  alt=""
                  className="size-6 rounded-full cursor-pointer"
                />
                {isDropDownOpen && (
                  <div className="absolute right-0 mt-3 p-4 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <ul className="font-medium space-y-4 p-2">
                      {dropdownMenus.map((menu, i) => (
                        <li key={i}>
                          <Link
                            className="dropdown-items"
                            onClick={() => setIsDropDownOpen(false)}
                            to={menu.path}
                          >
                            {menu.Label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link className="dropdown-items" onClick={handleLogOut}>
                          Logout
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <Link to="login">
                <i className="ri-user-line"></i>
              </Link>
            )}
          </span>
        </div>
      </nav>

      {isCartOpen && (
        <CartModal
          products={products}
          isOpen={isCartOpen}
          onClose={handleCartToggle}
        />
      )}
    </header>
  );
};

export default Navbar;
