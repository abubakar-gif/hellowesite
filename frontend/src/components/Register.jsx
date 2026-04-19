import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterUserMutation } from "../redux/features/auth/authapi";

function Register() {
  const [massage, setmassag] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [Username, setUserName] = useState("");

  const [registerUser, { isLoading }] = useRegisterUserMutation();
  const navgate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = {
      email,
      password,
      Username,
    };

    try {
      await registerUser(data).unwrap();
      alert("Registration successful");
      navgate("/login");
    } catch (error) {
      setmassag("Registration failed");
    }
  };
  return (
    <section className="h-screen flex items-center justify-center">
      <div className="max-w-sm border shadow bg-white mx-auto p-8">
        <h2 className="text-2xl font-semibold pt-5">Register</h2>
        <form
          onSubmit={(e) => handleLogin(e)}
          action=""
          className="space-y-5 max-w-sm mx-auto pt-8"
        >
          <input
            onChange={(e) => {
              setUserName(e.target.value);
            }}
            type="text"
            name="Username"
            id="Username"
            placeholder="Username"
            required
            className="w-full bg-grey-100 focus:outline-none px-5 py-3"
          />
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
            Register
          </button>
        </form>

        <p className="my-5 italic text-sm text-center">
          Already have an account?
          <Link to="/Login" className="text-red-700 px-1 underline">
            {" "}
            Login{" "}
          </Link>
          Here
        </p>
      </div>
    </section>
  );
}

export default Register;
