import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleLogin = () => {
    let newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      alert("Login Successful ✅");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="w-full max-w-md p-6 text-center">

        <h1 className="text-3xl font-bold mb-6">Facebook</h1>

        <div className="relative mb-2 backdrop:blur-sm bg-white/30 rounded-md shadow-lg">
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder=" "
            className={`peer w-full px-4 pt-6 pb-2 border rounded-md focus:outline-none focus:ring-2 
              ${errors.email ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"}`}
          />

          <label className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2
            text-gray-500 text-base transition-all duration-200 pointer-events-none whitespace-nowrap
            peer-placeholder-shown:top-1/2 
            peer-placeholder-shown:left-1/2 
            peer-placeholder-shown:-translate-x-1/2 
            peer-placeholder-shown:-translate-y-1/2 
            peer-focus:top-1 
            peer-focus:left-4 
            peer-focus:translate-x-0 
            peer-focus:translate-y-0 
            peer-focus:text-xs 
            peer-focus:text-blue-500
            peer-not-placeholder-shown:top-1 
            peer-not-placeholder-shown:left-4 
            peer-not-placeholder-shown:translate-x-0 
            peer-not-placeholder-shown:translate-y-0 
            peer-not-placeholder-shown:text-xs">
            Email address or phone number
          </label>

          {errors.email && (
            <p className="text-red-500 text-sm text-left mt-1">{errors.email}</p>
          )}
        </div>

        <div className="relative mb-2 backdrop:blur-sm bg-white/30 rounded-md shadow-lg">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder=" "
            className={`peer w-full px-4 pt-6 pb-2 border rounded-md focus:outline-none focus:ring-2 
              ${errors.password ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"}`}
          />

          <label className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2
            text-gray-500 text-base transition-all duration-200 pointer-events-none whitespace-nowrap
            peer-placeholder-shown:top-1/2 
            peer-placeholder-shown:left-1/2 
            peer-placeholder-shown:-translate-x-1/2 
            peer-placeholder-shown:-translate-y-1/2 
            peer-focus:top-1 
            peer-focus:left-4 
            peer-focus:translate-x-0 
            peer-focus:translate-y-0 
            peer-focus:text-xs 
            peer-focus:text-blue-500
            peer-not-placeholder-shown:top-1 
            peer-not-placeholder-shown:left-4 
            peer-not-placeholder-shown:translate-x-0 
            peer-not-placeholder-shown:translate-y-0 
            peer-not-placeholder-shown:text-xs">
            Password
          </label>

          {errors.password && (
            <p className="text-red-500 text-sm text-left mt-1">{errors.password}</p>
          )}
        </div>

        <button
          onClick={handleLogin}
          className="w-full py-3 mt-3 mb-3 text-white bg-blue-600 rounded-md hover:bg-blue-700 font-semibold"
        >
          Log in
        </button>

        <p className="text-blue-600 text-sm cursor-pointer hover:underline mb-4">
          Forgotten password?
        </p>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-500 text-sm">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <button className="w-full py-3 text-white bg-green-500 rounded-md hover:bg-green-600 font-semibold">
          Create new account
        </button>

        <p className=" text-sm text-blue-500 cursor-pointer hover:underline mt-20">
          Continue without Login
        </p>

      </div>
    </div>
  );
}