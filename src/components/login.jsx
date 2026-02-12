import React from "react";

const login = () => {
  return (
    <div className="m-auto w-[50%] h-[80%]  bg-gray-100 pb-10">
      <div className="mt-10 p-10 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Cal.com</h1>
      </div>
      <div className="text-center pb-6">
        <h2 className="text-3xl font-bold text-gray-900">Welcome back</h2>
      </div>
      <div className="bg-white w-[70%] rounded-lg shadow-md mx-auto">
        <form className="space-y-6 pb-10 ">
          <div className="mb-4 ">
            <label
              htmlFor="email"
              className="block text-1xl font-bold text-gray-700  mb-2 pt-6 pl-14"
            >
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="w-[80%] mx-auto block p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
              placeholder="john.doe@example.com"
            />
          </div>
          <div className="mb-4">
            <div className="flex justify-between items-center">
              <label
                htmlFor="password"
                className="block text-1xl font-bold text-gray-700 mb-2 pt-2 pl-14"
              >
                Password
              </label>
              <a
                href="#"
                className="pr-14 text-gray-600 hover:text-blue-900 transition-colors"
              >
                Forgot?
              </a>
            </div>
            <input
              type="password"
              id="password"
              className="w-[80%] mx-auto block p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
              placeholder="Enter your password"
            />
          </div>
          <div className="mb-4">
            <button
              type="submit"
              className="w-[80%] mx-auto block bg-black text-white font-bold py-2 px-4 rounded-md hover:bg-blue-600 transition-colors"
            >
              Log in
            </button>
          </div>
          <hr className="w-[80%] mx-auto border-black border-1 mb-4" />

          <div className="mb-4">
            <button
              type="submit"
              className="w-[80%] mx-auto block border-black border text-black font-bold py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
            >
              Log in with Google
            </button>
          </div>
          <div className="mb-4">
            <button
              type="submit"
              className="w-[80%] mx-auto block border-black border  text-black font-bold py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
            >
              Log in with SAML
            </button>
          </div>
        </form>
      </div>
      <div className="text-center mt-4">
        <a
          href="#"
          className="pr-14 text-gray-600 hover:text-blue-900 transition-colors"
        >
          Don't have an account?
        </a>
      </div>
    </div>
  );
};

export default login;
