
// function App() {
//   return (
//     <div className="Website">

//       {/* Top Contact Bar */}
//       <div className="top-header">
//         <div>
//           ☎️ +213 (0)124 456 789;
//           <span>contact@email.com</span>
//         </div>

//         <div className="social">
//           f ❤️ ◦
//         </div>
//       </div>

//       {/* Navigation Bar */}
//       <nav className="navbar">
//         <h2>Root<span>.</span></h2>

//         <ul>
//           <li>HOME</li>
//           <li>ABOUT</li>
//           <li>SERVICES</li>
//           <li>BLOG</li>
//           <li>CONTACT</li>
//         </ul>
//       </nav>

//       {/* Welcome Section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1>WELCOME</h1>
//           <p>Welcome to our website</p>

//           <button className="learn-btn">
//             Learn More
//           </button>

//           <button className="contact-btn">
//             Contact Us
//           </button>
//         </div>
//       </section>

//       {/* Company Section */}
//       <section className="company">
//         <h2>Our <span>company</span></h2>

//         <div className="underline"></div>

//         <p>
//           Welcome to our company website.
//         </p>
//       </section>

//     </div>
//   );
// }

// export default App;
// import './App.css';
// import Home from "./components/Home";

// import About from "./components/About";
// import Info from "./components/Info";
// import Contact from "./components/Contact";


// function App() {
//   return (
//     <>
//     <Product_detail name  ="mobile"/>
//     <Contact name ="8907865412"/>
//       <Home />
//       <About />
//       <Info name ="sameera" />
//     </>
//   );
// }

// export default App;
// import { useState} from "react";
// function App(){
//   const [count,setCount]=useState(0);
//   return(
//     <div>
//       <h1> Counter: { count}</h1>
//       <button onClick={()=> setCount(count+1)}>
//         Increment
//       </button>
//       <button onClick={()=> setCount(count-1)}>
//         Decrement
//       </button>
//       <button onClick={()=> setCount(0)}>
//         Reset
//       </button>
//     </div>
//   );
// }
// export default App;
// import React,{useState} from "react";
// function App(){
//   const[color,setColor]=useState("White");
//   return(
//     <div style={{backgroundColor:color,paddding:"250px"}}>
//       <h1>color changing application</h1> 
//         <button onClick={()=>
//           setColor("red")}>Red</button>
//           <button onClick={()=>
//           setColor("blue")}>blue</button>
//           <button onClick={()=>
//           setColor("green")}>green</button>
//           <button onClick={()=>
//           setColor("purple")}>purple</button>
//     </div>
//   );
// }
// export default App;
// import {useState}from"react";
// function App(){
//   const[show,setShow]=useState(false);
//   return(
//     <div>
//       <input type={show?"text":"password"}
//       placeholder
//       ="Enter password"/>
//       <button onClick={()=>setShow(!show)}>
//         {show?"hide":"show"}</button>
//     </div>
//   );
// }
// export default App;
// import { useState}from"react";
// function App(){
//   const[Name,setName]=useState();
//   return(
//     <div>
//       <h2>onchange example</h2>
//       <input type ="text"onChange={(e)=> {setName(e.target.value)}}
//       placeholder="Enter Your Name:"/>
//         <h3>hello {name}</h3>
//     </div>
//   );
// }
// export default App;


// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [Name, setName] = useState("");
//   const [Email, setEmail] = useState("");
//   const [Password, setPassword] = useState("");
//   const [ConfirmPassword, setConfirmPassword] = useState("");
//   const [Phone, setPhone] = useState("");
//   const [Gender, setGender] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (Password !== ConfirmPassword) {
//       alert("Password does not match!");
//       return;
//     }

//     alert("Registration Successful!");

//     console.log({
//       Name,
//       Email,
//       Password,
//       Phone,
//       Gender
//     });
//   };

//   return (
//     <div className="container">
//       <div className="register-box">

//         <h2>Create Account</h2>
//         <p className="subtitle">
//           Please fill in your details to register
//         </p>

//         <form onSubmit={handleSubmit}>

//           <label>Full Name</label>
//           <input
//             type="text"
//             placeholder="Enter your full name"
//             onChange={(e) => setName(e.target.value)}
//             required
//           />

//           <label>Email Address</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="Enter password"
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <label>Confirm Password</label>
//           <input
//             type="password"
//             placeholder="Confirm password"
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//           />

//           <label>Phone Number</label>
//           <input
//             type="tel"
//             placeholder="Enter phone number"
//             onChange={(e) => setPhone(e.target.value)}
//             required
//           />

//           <label>Gender</label>
//           <select
//             onChange={(e) => setGender(e.target.value)}
//             required
//             defaultValue=""
//           >
//             <option value="" disabled>Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>

//           <button type="submit">
//             Create Account
//           </button>

//         </form>

//         <div className="details">
//           <h3>Registration Details</h3>
//           <p>Name: {Name}</p>
//           <p>Email: {Email}</p>
//           <p>Phone: {Phone}</p>
//           <p>Gender: {Gender}</p>
//         </div>

//         <p className="login">
//           Already have an account? <a href="#">Login</a>
//         </p>

//       </div>
//     </div>
//   );
// }

// export default App;
 
// import React, { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     document.title = "count: " + count;
//   }, [count]);

//   return (
//     <div>
//       <h2>count: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Click me</button>
//     </div>
//   );
// }

// export default App;



// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const [products] = useState([
//     {
//       id: 1,
//       name: "Rolex Watch",
//       price: 50000,
//       image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
//     },
//     {
//       id: 2,
//       name: "Casio Watch",
//       price: 20000,
//       image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
//     },
//     {
//       id: 3,
//       name: "Fossil Watch",
//       price: 12000,
//       image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500"
//     },
//     {
//       id: 4,
//       name: "Titan Watch",
//       price: 8000,
//       image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500"
//     },
//     {
//       id: 5,
//       name: "Smart Watch",
//       price: 5000,
//       image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
//     },
//     {
//       id: 6,
//       name: "Luxury Watch",
//       price: 35000,
//       image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=500"
//     }
//   ]);

//   const [cart, setCart] = useState([]);

//   // Add To Cart
//   const addToCart = (product) => {
//     setCart((prevCart) => {
//       const existing = prevCart.find(
//         (item) => item.id === product.id
//       );

//       if (existing) {
//         return prevCart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...prevCart, { ...product, quantity: 1 }];
//     });
//   };

//   // Remove From Cart
//   const removeFromCart = (id) => {
//     setCart((prevCart) =>
//       prevCart.filter((item) => item.id !== id)
//     );
//   };

//   // Increase Quantity
//   const increaseQty = (id) => {
//     setCart((prevCart) =>
//       prevCart.map((item) =>
//         item.id === id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//     );
//   };

//   // Decrease Quantity
//   const decreaseQty = (id) => {
//     setCart((prevCart) =>
//       prevCart
//         .map((item) =>
//           item.id === id
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );
//   };

//   // Total Price
//   const total = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const cartCount = cart.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   return (
//     <div className="container">

//       {/* Header */}

//       <header>
//         <h1>⌚ Elora Store</h1>
//         <div className="cart-count">
//           🛒 Cart ({cartCount})
//         </div>
//       </header>

//       <h2 className="heading">Our Premium Watches</h2>

//       {/* Products */}

//       <div className="product-list">

//         {products.map((product) => (
//           <div className="product-card" key={product.id}>

//             <img
//               src={product.image}
//               alt={product.name}
//             />

//             <h3>{product.name}</h3>

//             <p className="price">
//               ₹{product.price.toLocaleString("en-IN")}
//             </p>

//             <button
//               className="add-btn"
//               onClick={() => addToCart(product)}
//             >
//               Add To Cart
//             </button>

//           </div>
//         ))}

//       </div>

//       {/* Cart */}

//       <div className="cart-section">

//         <h2>🛒 My Shopping Cart ({cartCount})</h2>

//         {cart.length === 0 ? (
//           <p className="empty-cart">
//             Your Cart is Empty!
//           </p>
//         ) : (

//           cart.map((item) => (
//             <div className="cart-item" key={item.id}>

//               <img
//                 src={item.image}
//                 alt={item.name}
//               />

//               <div className="cart-details">

//                 <h3>{item.name}</h3>

//                 <p>
//                   Price: ₹{item.price.toLocaleString("en-IN")}
//                 </p>

//                 <div className="quantity">
//                   <button onClick={() => decreaseQty(item.id)}>
//                     -
//                   </button>

//                   <span>{item.quantity}</span>

//                   <button onClick={() => increaseQty(item.id)}>
//                     +
//                   </button>
//                 </div>

//                 <p>
//                   Subtotal: ₹{(
//                     item.price * item.quantity
//                   ).toLocaleString("en-IN")}
//                 </p>

//               </div>

//               <button
//                 className="remove-btn"
//                 onClick={() => removeFromCart(item.id)}
//               >
//                 Remove
//               </button>

//             </div>
//           ))

//         )}

//         <h2 className="total">
//           Total Price: ₹{total.toLocaleString("en-IN")}
//         </h2>

//       </div>

//     </div>
//   );
// }


// import React, { useState } from "react";

// function App() {

//   const [mark, setMark] = useState("");
//   const [grade, setGrade] = useState("");

//   const checkGrade = () => {

//     const studentMark = Number(mark);

//     if (mark === "" || studentMark < 0 || studentMark > 100) {
//       setGrade("Please Enter Valid Mark");
//     }

//     else if (studentMark >= 90) {
//       setGrade("A Grade");
//     }

//     else if (studentMark >= 75) {
//       setGrade("B Grade");
//     }

//     else if (studentMark >= 50) {
//       setGrade("C Grade");
//     }

//     else {
//       setGrade("F Grade");
//     }

//   };

//   return (
//     <div style={{
//       textAlign: "center",
//       marginTop: "100px"
//     }}>

//       <h1>Student Grade</h1>

//       <input
//         type="number"
//         placeholder="Enter Student Mark"
//         value={mark}
//         onChange={(e) => {
//           setMark(e.target.value);
//           setGrade("");
//         }}
//       />

//       <br /><br />

//       <button onClick={checkGrade}>
//         Check Grade
//       </button>

//       <h2>{grade}</h2>

//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const [amount, setAmount] = useState("");
//   const [discount, setDiscount] = useState("");
//   const [finalAmount, setFinalAmount] = useState("");

//   const checkDiscount = () => {

//     const purchase = Number(amount);
//     let percentage = 0;

//     if (amount === "" || purchase < 0) {
//       setDiscount("Please Enter Valid Amount");
//       setFinalAmount("");
//     }

//     else if (purchase >= 5000) {
//       percentage = 20;
//     }

//     else if (purchase >= 3000) {
//       percentage = 10;
//     }

//     else if (purchase >= 1000) {
//       percentage = 5;
//     }

//     else {
//       percentage = 0;
//     }

//     if (amount !== "" && purchase >= 0) {
//       const discountAmount = purchase * percentage / 100;
//       const total = purchase - discountAmount;

//       setDiscount(percentage + "% Discount");
//       setFinalAmount(total);
//     }

//   };

//   return (
//     <div className="main">

//       <div className="card">

//         <h1>Discount Calculator</h1>

//         <input
//           type="number"
//           placeholder="Enter Purchase Amount"
//           value={amount}
//           onChange={(e) => {
//             setAmount(e.target.value);
//             setDiscount("");
//             setFinalAmount("");
//           }}
//         />

//         <button onClick={checkDiscount}>
//           Check Discount
//         </button>

//         <h2>{discount}</h2>

//         {finalAmount !== "" && (
//           <h3>Final Amount: ₹{finalAmount}</h3>
//         )}

//       </div>

//     </div>
//   );
// }

// export default App;


// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const [password, setPassword] = useState("");
//   const [strength, setStrength] = useState("");
//   const [reason, setReason] = useState("");

//   const checkPassword = (value) => {

//     setPassword(value);

//     if (value === "") {
//       setStrength("");
//       setReason("");
//       return;
//     }

//     const upper = /[A-Z]/.test(value);
//     const lower = /[a-z]/.test(value);
//     const number = /[0-9]/.test(value);
//     const special = /[^A-Za-z0-9]/.test(value);
//     const length = value.length >= 8;

//     if (value.length < 6) {

//       setStrength("Weak Password");
//       setReason("Password is too short. Minimum 6 characters required.");

//     }

//     else if (
//       length && upper && lower && number && special
//     ) {

//       setStrength("Strong Password");
//       setReason("Excellent! All password requirements are satisfied.");

//     }

//     else {

//       setStrength("Medium Password");

//       let missing = [];

//       if (!length) missing.push("8 characters");
//       if (!upper) missing.push("Uppercase letter");
//       if (!lower) missing.push("Lowercase letter");
//       if (!number) missing.push("Number");
//       if (!special) missing.push("Special character");

//       setReason("Missing: " + missing.join(", "));

//     }

//   };

//   return (

//     <div className="main">

//       <div className="card">

//         <h1>Password Checker</h1>

//         <p className="subtitle">
//           Check Your Password Strength
//         </p>

//         <input
//           type="password"
//           placeholder="Enter Your Password"
//           value={password}
//           onChange={(e) => checkPassword(e.target.value)}
//         />

//         <h2 className={
//           strength === "Weak Password"
//             ? "weak"
//             : strength === "Medium Password"
//             ? "medium"
//             : strength === "Strong Password"
//             ? "strong"
//             : ""
//         }>
//           {strength}
//         </h2>

//         <p className="reason">
//           {reason}
//         </p>

//       </div>

//     </div>

//   );

// }

// export default App;



// import React from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Home from "./components/home";
// import About from "./components/about";
// import Contact from "./components/Contact";
// import Login from "./components/Login";
// import "./App.css";
// function App() {
//   return (
//     <BrowserRouter>

//       <nav>
//         <Link to="/">Home</Link> |
//         <Link to="/about">About</Link> |
//         <Link to="/contact">Contact</Link> |
//         <Link to="/login">Login</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Product from "./pages/product_detail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/product/:id"
            element={<Product />}
          />

          <Route path="/cart" element={<Cart />} />

          <Route path="/login" element={<Login />} />
        </Routes>

      </BrowserRouter>
    </CartProvider>
  );
}

export default App;





















































0





























































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































