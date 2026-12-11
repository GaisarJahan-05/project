
import { useCart } from "../context/CartContext";

function Cart() {

  const {
    cart,
    removeFromCart,
    updateQuantity,
    total
  } = useCart();

  return (
    <div className="cart">

      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (

        <h2>Your Cart Is Empty!</h2>

      ) : (

        <>
          {cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                >
                  -
                </button>

                <span> {item.quantity} </span>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>

                <br /><br />

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          <h2>Total: ₹{total}</h2>

          <button>Checkout</button>

        </>

      )}

    </div>
  );
}

export default Cart;
