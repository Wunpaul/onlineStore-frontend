// src/components/Cart.jsx
export default function Cart({ cart, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + (item.productPrice * item.quantity), 0);

  return (
    <div className="bg-purple-200 p-4 rounded-xl w-full max-w-md mt-6">
      <h2 className="text-xl font-bold mb-3">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-700">Cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.id} className="flex justify-between">
                <span>{item.productName} (x{item.quantity})</span>
                <span>${(item.productPrice * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-bold">Total: ${total.toFixed(2)}</p>
          <button
            onClick={onCheckout}
            className="bg-purple-600 text-white px-4 py-2 rounded mt-3"
          >
            Checkout
          </button>
        </>
      )}
    </div>
  );
}
