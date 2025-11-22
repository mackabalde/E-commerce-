

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios"; // ✅ On importe Axios

// export default function Dashboard() {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   // ✅ Charger l’utilisateur connecté
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return;

//     // ✅ Requête avec Axios
//     axios
//       .get("http://localhost:5000/api/auth/me", {
//         headers: {
//           Authorization: `Bearer ${token}`, // On envoie le token
//         },
//       })
//       .then((res) => {
//         setUser(res.data.user || res.data); 
//         console.log("Réponse API :", res.data); // Vérification console
//       })
//       .catch((err) => {
//         console.error("Erreur :", err);
//       });
//   }, []);

//   //  Fonction Logout
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">
//         <h2 className="text-2xl font-bold text-green-600 mb-4">Dashboard</h2>

//         {user ? (
//           <div className="space-y-2">
//             <p>
//               <span className="font-semibold"> Nom :</span> {user.pseudo}
//             </p>
//             <p>
//               <span className="font-semibold"> Email :</span> {user.email}
//             </p>
//             <p>
//               <span className="font-semibold"> Rôle :</span> {user.role}
//             </p>

//             <button
//               onClick={handleLogout}
//               className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-xl transition"
//             >
//               Déconnexion
//             </button>
//           </div>
//         ) : (
//           <p>Chargement...</p>
//         )}
//       </div>
//     </div>
//   );
// }
