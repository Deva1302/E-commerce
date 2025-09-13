import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold">🛍️ MiniStore</Link>
      <Link to="/cart">🛒 Cart ({cart.length})</Link>
    </nav>
  );
};

export default Navbar;
