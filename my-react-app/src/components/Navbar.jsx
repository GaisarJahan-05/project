
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {

  const { cart } = useCart();

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  return (
    <nav className="navbar">

      <h2>Ethnic Elegance</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart">
          Cart ({count})
        </Link>

        <Link to="/login">Login</Link>
      </div>

    </nav>
  );
}

export default Navbar;
