// src/features/auth/LoginPage.jsx
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./AuthSlice";
import { Navigate } from "react-router-dom";

const LoginPage = () => {
  const dispatch = useDispatch();
  const { token, loading } = useSelector((s) => s.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (token) return <Navigate to="/" replace />;

  console.log("token..", token)

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
    console.log("credentials", email, password)
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow w-full max-w-sm"
      >
        <h3 className="text-xl font-semibold mb-4">Admin Login</h3>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full p-2 border rounded mb-3"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          className="w-full p-2 border rounded mb-4"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          {loading ? "Logging..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
