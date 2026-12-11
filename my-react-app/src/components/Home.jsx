
// function Home() {
//   return (
//     <div>
//       <h1>Welcome to Home Page</h1>
//       <p>This is Home Page.</p>
//     </div>
//   );
// }

// export default Home;


import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "Silk Saree",
    price: 2499,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
  },
  {
    id: 2,
    name: "Designer Kurti",
    price: 999,
    image: "https://images.unsplash.com/photo-1583391733981-849840a6c4c2?w=500"
  },
  {
    id: 3,
    name: "Lehenga",
    price: 4999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
  },
  {
    id: 4,
    name: "Anarkali Dress",
    price: 1899,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500"
  }
];

function Home() {
  const { addToCart } = useCart();

  return (
    <div className="home">

      <section className="hero">
        <h1>Ethnic Elegance</h1>
        <p>Discover Beautiful Traditional Dresses</p>
        <a href="#products">Shop Now</a>
      </section>

      <h2 className="title" id="products">
        Our Ethnic Collection
      </h2>

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>

            <Link to={`/product/${product.id}`}>
              <img src={product.image} alt={product.name} />
            </Link>

            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add To Cart
            </button>

            <Link to={`/product/${product.id}`}>
              View Details
            </Link>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Home;
