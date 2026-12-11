// import React from 'react'
// const product_detail=(props) =>{
//     return(
//         <div> product : {props.name}
//         </div>
//     )
// }
// export default Info


import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "Silk Saree",
    price: 2499,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500",
    description: "Beautiful traditional silk saree."
  },
  {
    id: 2,
    name: "Designer Kurti",
    price: 999,
    image: "https://images.unsplash.com/photo-1583391733981-849840a6c4c2?w=500",
    description: "Stylish printed kurti for women."
  },
  {
    id: 3,
    name: "Lehenga",
    price: 4999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
    description: "Elegant lehenga for special occasions."
  },
  {
    id: 4,
    name: "Anarkali Dress",
    price: 1899,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500",
    description: "Beautiful traditional Anarkali dress."
  }
];

function Product() {

  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="product-details">

      <img src={product.image} alt={product.name} />

      <div>
        <h1>{product.name}</h1>

        <h2>₹{product.price}</h2>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add To Cart
        </button>

        <br /><br />

        <Link to="/">Back To Home</Link>
      </div>

    </div>
  );
}

export default Product;
