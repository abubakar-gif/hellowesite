import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from "../redux/features/auth/authapi";
import { getBaseUrl } from "../utils/baseUrl";
import { setUser } from "../redux/features/auth/authSlice";

function Login() {
  const [massage, setMessage] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const disptach = useDispatch();
  const [loginUser, { isLoading: loginLoading }] = useLoginUserMutation();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = {
      email,
      password,
    };

    try {
      const response = await loginUser(data).unwrap();
      // console.log(response);
      const { token, user } = await response;
      // console.log(token);
       disptach(setUser({user}))
      alert("Login successful");
      navigate("/");
    } catch (error) {
      setMessage("Please provide a vaild email and password");
    }
  };

  return (
    <section className="h-screen flex items-center justify-center">
      <div className="max-w-sm border shadow bg-white mx-auto p-8">
        <h2 className="text-2xl font-semibold pt-5">Login</h2>
        <form
          onSubmit={(e) => handleLogin(e)}
          className="space-y-5 max-w-sm mx-auto pt-8"
        >
          <input
            onChange={(e) => {
              setemail(e.target.value);
            }}
            type="email"
            name="email"
            id="email"
            placeholder="email Adress"
            required
            className="w-full bg-grey-100 focus:outline-none px-5 py-3"
          />
          <input
            onChange={(e) => {
              setpassword(e.target.value);
            }}
            type="password"
            name="password"
            id="password"
            placeholder="password"
            required
            className="w-full bg-grey-100 focus:outline-none px-5 py-3"
          />
          {massage && <p className="text-red-500">{massage}</p>}
          <button
            type="submit"
            className="w-full mt-5 bg-primary text-white hover:bg-indigo-500 font-medium py-3 rounded-md"
          >
            Login
          </button>
        </form>

        <p className="my-5 italic text-sm text-center">
          Don't have an account?
          <Link to="/register" className="text-red-700 px-1 underline">
            {" "}
            Register{" "}
          </Link>
          Here
        </p>
      </div>
    </section>
  );
}

export default Login;
