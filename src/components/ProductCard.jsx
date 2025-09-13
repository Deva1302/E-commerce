import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white shadow-md rounded p-4 flex flex-col">
      <img src={product.image} alt={product.title} className="h-40 object-contain mb-2" />
      <h2 className="text-sm font-semibold mb-1">{product.title}</h2>
      <p className="text-green-600 font-bold mb-2">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
