import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const CartPage = () => {
  const { cart, removeFromCart, total } = useContext(CartContext);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Your Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id} className="flex items-center justify-between mb-4 bg-white p-2 rounded shadow">
              <img src={item.image} alt={item.title} className="h-16" />
              <span className="w-1/2 px-2">{item.title}</span>
              <span className="font-bold">${item.price}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <h2 className="text-lg font-bold mt-4">Total: ${total.toFixed(2)}</h2>
        </div>
      )}
    </div>
  );
};

export default CartPage;
