// // import { useState } from "react";
// // import { useCart } from "../context/CartContext";
// // import axios from "axios";

// // function CheckoutPage() {
// //   const { cart, total, clearCart } = useCart();
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     setMessage("");

// //     try {
// //       // Transformer le panier dans le format attendu
// //       const products = cart.map(item => ({
// //         product: item.id, // ⚠️ Assure-toi que "id" correspond bien à _id dans Mongo
// //         quantity: item.quantity
// //       }));

// //       const response = await axios.post(
// //         "http://localhost:5000/api/commandes/createOrder",
// //         { products }, // ✅ c’est ce que ton backend attend
// //         { withCredentials: true } // ⚠️ si tu utilises JWT/cookies pour l’auth
// //       );

// //       if (response.status === 201) {
// //         setMessage("✅ Commande créée avec succès !");
// //         clearCart();
// //       }
// //     } catch (error) {
// //       setMessage("❌ Erreur lors de la création de la commande.");
// //       console.error(error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-2xl font-bold mb-4">Finaliser ma commande</h1>

// //       {cart.length === 0 ? (
// //         <p className="text-gray-600">Votre panier est vide.</p>
// //       ) : (
// //         <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
// //           <h3 className="text-xl font-bold">Total : {total} GNF</h3>

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
// //           >
// //             {loading ? "Envoi en cours..." : "Valider ma commande"}
// //           </button>

// //           {message && <p className="mt-2">{message}</p>}
// //         </form>
// //       )}
// //     </div>
// //   );
// // }

// // export default CheckoutPage;

// // import { useState } from "react";
// // import { useCart } from "../context/CartContext";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // function CheckoutPage() {
// //   const { cart, clearCart } = useCart();
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (cart.length === 0) {
// //       setMessage("Votre panier est vide !");
// //       return;
// //     }

// //     setLoading(true);
// //     setMessage("");

// //     try {
// //               // 🔑 Récupérer le token
// //     const token = localStorage.getItem("token");

// //     if (!token) {
// //       setMessage("❌ Vous devez être connecté pour passer une commande.");
// //       setLoading(false);
// //       return;
// //     }

// //       const response = await axios.post("http://localhost:5000/api/commandes/createOrder", {
// //         products: cart.map((item) => ({
// //           product: item._id, // ⚠️ assure-toi que le cart stocke bien l’ID MongoDB
// //           quantity: item.quantity,
// //         })),
// //       }, {
// //         headers: {
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });

// //       if (response.status === 201) {
// //         setMessage("✅ Commande passée avec succès !");
// //         clearCart();
// //         setTimeout(() => navigate("/"), 2000);
// //       }
// //     } catch (error) {
// //       console.error(error.response?.data || error.message);
// //       setMessage("❌ Erreur lors du passage de la commande.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="p-6 max-w-lg mx-auto">
// //       <h1 className="text-2xl font-bold mb-4">Finaliser ma commande</h1>

// //       {message && (
// //         <p className="mb-4 p-2 rounded-lg text-center bg-gray-100">
// //           {message}
// //         </p>
// //       )}

// //       <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 shadow rounded-lg">
// //         <button
// //           type="submit"
// //           disabled={loading}
// //           className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
// //         >
// //           {loading ? "Envoi en cours..." : "Valider la commande"}
// //         </button>
// //       </form>
// //     </div>
// //   );
// // }

// // export default CheckoutPage;

// import { useState } from "react";
// import { useCart } from "../context/CartContext";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// function CheckoutPage() {
//   const { cart, clearCart } = useCart();
//   const { token } = useAuth(); // ✅ récupération du token depuis AuthContext
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (cart.length === 0) {
//       setMessage("Votre panier est vide !");
//       return;
//     }

//     if (!token) {
//       setMessage("❌ Vous devez être connecté pour passer une commande.");
//       return;
//     }

//     setLoading(true);
//     setMessage("");

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/commandes/createOrder",
//         {
//           products: cart.map((item) => ({
//             product: item._id, // vérifie bien que c’est `_id` dans ton cart
//             quantity: item.quantity,
//           })),
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`, // ✅ token envoyé
//           },
//         }
//       );

//       if (response.status === 201) {
//         setMessage("✅ Commande passée avec succès !");
//         clearCart();
//         setTimeout(() => navigate("/"), 2000);
//       }
//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       setMessage("❌ Erreur lors du passage de la commande.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-6 max-w-lg mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Finaliser ma commande</h1>

//       {message && (
//         <p className="mb-4 p-2 rounded-lg text-center bg-gray-100">
//           {message}
//         </p>
//       )}

//       <form
//         onSubmit={handleSubmit}
//         className="space-y-4 bg-white p-6 shadow rounded-lg"
//       >
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
//         >
//           {loading ? "Envoi en cours..." : "Valider la commande"}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default CheckoutPage;


import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useAuth();

  const handleOrder = async () => {
    if (cart.length === 0) return;

    try {
      await axios.post(API_URL, {
        userId: user.id,
        products: cart.map((item) => ({ productId: item._id, quantity: item.quantity })),
      });
      clearCart();
      alert("Commande validée !");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la commande.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Validation de la commande</h2>
      {cart.map((item) => (
        <p key={item._id}>{item.name} x {item.quantity}</p>
      ))}
      <button 
        onClick={handleOrder} 
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded-xl">
        Passer commande
      </button>
    </div>
  );
}

export default Checkout;
