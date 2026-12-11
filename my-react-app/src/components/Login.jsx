
// import React, { useState } from "react";

// function Login() {

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleLogin = () => {

//     if (username === "admin" && password === "12345") {
//       setMessage("Login Successful!");
//     } 
//     else {
//       setMessage("Invalid Username or Password!");
//     }

//   };

//   return (

//     <div className="login-container">

//       <div className="login-card">

//         <h1>Welcome Back!</h1>

//         <p className="login-subtitle">
//           Please login to continue
//         </p>

//         <input
//           type="text"
//           placeholder="Enter Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button onClick={handleLogin}>
//           Login
//         </button>

//         <h3 className={
//           message === "Login Successful!"
//             ? "success"
//             : "error"
//         }>
//           {message}
//         </h3>

//       </div>

//     </div>

//   );
// }

// export default Login;




import { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (!email || !password) {
      alert("Please enter all details");
      return;
    }

    alert("Login successful!");
  };

  return (
    <div className="login">

      <form onSubmit={handleLogin}>

        <h1>Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;
