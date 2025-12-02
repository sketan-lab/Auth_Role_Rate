import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";

const App: React.FC = () => {
  const [view, setView] = useState<"login" | "register">("login");

  return (
    <div className="flex flex-col items-center mt-10">

      <div className="flex gap-4 mb-6">
        <button 
          onClick={() => setView("login")}
          className={`p-2 rounded ${view === "login" ? "bg-blue-600 text-white" : "bg-gray-300"}`}
        >
          Login
        </button>

        <button 
          onClick={() => setView("register")}
          className={`p-2 rounded ${view === "register" ? "bg-green-600 text-white" : "bg-gray-300"}`}
        >
          Register
        </button>
      </div>

      {view === "login" ? <Login /> : <Register />}
    </div>
  );
};

export default App;
