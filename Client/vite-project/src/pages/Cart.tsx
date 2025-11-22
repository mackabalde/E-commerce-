// import { useCart } from "../context/CartContext";

// function Cart() {
//   const { cart, removeFromCart, clearCart } = useCart();

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Mon Panier</h2>
//       {cart.length === 0 ? (
//         <p>Votre panier est vide.</p>
//       ) : (
//         <>
//           {cart.map((item) => (
//             <div key={item._id} className="flex justify-between items-center mb-4 p-4 border rounded-xl">
//               <div>
//                 <h3 className="font-bold">{item.name}</h3>
//                 <p>{item.price} GNF x {item.quantity}</p>
//               </div>
//               <button 
//                 onClick={() => removeFromCart(item._id)} 
//                 className="bg-red-500 text-white px-3 py-1 rounded-xl"
//               >
//                 Supprimer
//               </button>
//             </div>
//           ))}
//           <button 
//             onClick={clearCart}
//             className="mt-4 bg-green-600 text-white px-6 py-2 rounded-xl"
//           >
//             Vider le panier
//           </button>
//         </>
//       )}
//     </div>
//   );
// }

// export default Cart;



// import { Link } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// function CardProduct({ product }: { product: any }) {
//   const { addToCart } = useCart();

//   return (
//     <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
//       <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
//       <div className="p-4">
//         <h3 className="text-lg font-bold">{product.name}</h3>
//         <p className="text-gray-600">{product.price} GNF</p>
//         <div className="flex justify-between items-center mt-2">
//           <Link
//             to={`/products/${product._id}`}
//             className="text-green-600 hover:underline"
//           >
//             Voir détail
//           </Link>
//           <button 
//             onClick={() => addToCart(product)} 
//             className="bg-green-600 text-white px-3 py-1 rounded-xl hover:bg-green-700"
//           >
//             Ajoutons au panier
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CardProduct;
