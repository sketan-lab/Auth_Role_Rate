import React, { useState } from "react";

interface LoginData {
  Username: string;
  Password: string;
}

export const Login: React.FC = () => {
  const [loginData, setLoginData] = useState<LoginData>({
    Username: "",
    Password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await response.json();
      console.log(data);
      alert("Login successful!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="Username"
          placeholder="Username"
          value={loginData.Username}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={loginData.Password}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
