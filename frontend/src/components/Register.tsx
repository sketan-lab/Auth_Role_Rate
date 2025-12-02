import React, { useState } from "react";

interface RegisterData {
  Name: string;
  Username: string;
  Password: string;
  Age: string; // always string
  Role: "user" | "admin";
}

const Register: React.FC = () => {
  const [formData, setFormData] = useState<RegisterData>({
    Name: "",
    Username: "",
    Password: "",
    Age: "",
    Role: "user",
  });

  // Works for both <input> and <select>
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value, // KEEP AS STRING
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Submitting:", formData);

    const response = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    console.log(result);
    alert(result.message || "Register request sent");
  };

  return (
    <div className="w-full max-w-sm mx-auto p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        
        <input
          type="text"
          name="Name"
          placeholder="Full Name"
          value={formData.Name}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="Username"
          placeholder="Username"
          value={formData.Username}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={formData.Password}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="Age"
          placeholder="Age"
          value={formData.Age}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="Role"
          value={formData.Role}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
