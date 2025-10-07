// src/components/ProductCard.jsx
export default function ProductCard({ product, onAddToCart, disabled }) {
  return (
    <div className="bg-purple-300 p-6 rounded-xl shadow-lg hover:shadow-xl transition">
      <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
      <p className="text-gray-700 mt-2">{product.description}</p>
      <p className="text-lg font-bold text-gray-900 mt-4">${product.price}</p>
      <button
        onClick={() => onAddToCart(product)}
        disabled={disabled}
        className={`mt-2 px-4 py-2 rounded text-white ${
          disabled
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {disabled ? "Adding..." : "Add to Cart"}
      </button>
    </div>
  );
}
