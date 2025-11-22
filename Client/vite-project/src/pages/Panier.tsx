// import { useCart } from "../context/CartContext";

// export default function CartPage() {
//   const { cart, removeFromCart, getTotal } = useCart();

//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-4">🛒 Mon Panier</h1>

//       {cart.length === 0 ? (
//         <p>Votre panier est vide.</p>
//       ) : (
//         <div>
//           {cart.map((item) => (
//             <div
//               key={item.id}
//               className="flex justify-between items-center border-b py-2"
//             >
//               <span>
//                 {item.name} (x{item.quantity})
//               </span>
//               <span>{item.price * item.quantity} GNF</span>
//               <button
//                 onClick={() => removeFromCart(item.id)}
//                 className="text-red-600"
//               >
//                 ❌ Supprimer
//               </button>
//             </div>
//           ))}

//           <h2 className="text-lg font-bold mt-4">
//             Total: {getTotal()} GNF
//           </h2>
//         </div>
//       )}
//     </div>
//   );
// }

import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const { cart, removeFromCart, clearCart, total } = useCart();
  const navigate = useNavigate();

  // Fonction pour passer à la page Checkout
  const handleCheckout = () => {
    navigate("/checkout"); // on créera cette page ensuite
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Mon Panier</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Votre panier est vide.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center p-4 bg-white shadow rounded-lg"
            >
              <div>
                <h2 className="text-lg font-semibold">{item.name}</h2>
                <p className="text-gray-600">{item.price} GNF</p>
              </div>
              <button
                onClick={() => removeFromCart(item)}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Supprimer
              </button>
            </div>
          ))}

          <div className="p-4 bg-gray-100 rounded-lg shadow">
            <h3 className="text-xl font-bold">Total : {total} GNF</h3>
          </div>

          <div className="flex gap-4">
            <button
              onClick={clearCart}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
            >
              Vider le panier
            </button>

            <button
              onClick={handleCheckout}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Commander
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
