
import React, { useState } from "react";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = () => {

    if (username === "admin" && password === "12345") {
      setMessage("Login Successful!");
    } else {
      setMessage("Invalid Username or Password!");
    }

  };

  return (
    <div>

      <h1>Login Page</h1>

      <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

      <h2>{message}</h2>

    </div>
  );
}

export default Login;
