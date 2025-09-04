import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>{item.name}</span>
              <span>${item.price}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={clearCart}
            className="bg-gray-700 text-white px-4 py-2 mt-4"
          >
            Clear Cart
          </button>
          <Link to="/checkout">
            <button className="bg-green-600 text-white px-4 py-2 ml-4">
              Checkout
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
export default Cart;
