// // import { useEffect, useState } from "react";
// // import { useAuth } from "../context/AuthContext";
// // import axios from "axios";

// // const API_URL = "http://localhost:5000/api/admin";

// // function AdminDashboard() {
// //   const { user } = useAuth();
// //   const [users, setUsers] = useState([]);
// //   const [products, setProducts] = useState([]);

// //   useEffect(() => {
// //     if (user?.role === "admin") {
// //       axios.get(`${API_URL}/users`).then(res => setUsers(res.data));
// //       axios.get(`${API_URL}/products`).then(res => setProducts(res.data));
// //     }
// //   }, [user]);

// //   const deleteUser = async (id) => {
// //     await axios.delete(`${API_URL}/user/${id}`);
// //     setUsers(users.filter(u => u._id !== id));
// //   };

// //   const deleteProduct = async (id) => {
// //     await axios.delete(`${API_URL}/product/${id}`);
// //     setProducts(products.filter(p => p._id !== id));
// //   };

// //   return (
// //     <div className="p-6">
// //       <h2 className="text-2xl font-bold mb-4">Tableau de bord Admin</h2>
      
// //       <h3 className="text-xl font-semibold mt-6 mb-2">Utilisateurs</h3>
// //       <ul className="space-y-2">
// //         {users.map(u => (
// //           <li key={u._id} className="flex justify-between border p-2 rounded">
// //             {u.pseudo} ({u.role})
// //             <button onClick={() => deleteUser(u._id)} className="bg-red-600 text-white px-3 py-1 rounded">
// //               Supprimer
// //             </button>
// //           </li>
// //         ))}
// //       </ul>

// //       <h3 className="text-xl font-semibold mt-6 mb-2">Produits</h3>
// //       <ul className="space-y-2">
// //         {products.map(p => (
// //           <li key={p._id} className="flex justify-between border p-2 rounded">
// //             {p.name} ({p.price} GNF)
// //             <button onClick={() => deleteProduct(p._id)} className="bg-red-600 text-white px-3 py-1 rounded">
// //               Supprimer
// //             </button>
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // }

// // export default AdminDashboard;

// // import { useEffect, useState } from "react";
// // import { useAuth } from "../context/AuthContext";
// // import axios from "axios";
// // import MainLayout from "../layouts/MainLayout";

// // const API_URL = "http://localhost:5000/api/admin";

// // function AdminDashboard() {
// //   const { user } = useAuth();
// //   const [users, setUsers] = useState([]);
// //   const [products, setProducts] = useState([]);
// //   const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });

// //   useEffect(() => {
// //     if (user?.role === "admin") {
// //       // 📊 Récupérer stats
// //       axios.get(`${API_URL}/stats`).then((res) => setStats(res.data));

// //       // 👥 Récupérer utilisateurs
// //       axios.get(`${API_URL}/users`).then((res) => setUsers(res.data));

// //       // 🛒 Récupérer produits
// //       axios.get(`${API_URL}/products`).then((res) => setProducts(res.data));
// //     }
// //   }, [user]);

// //   const deleteUser = async (id) => {
// //     await axios.delete(`${API_URL}/user/${id}`);
// //     setUsers(users.filter((u) => u._id !== id));
// //   };

// //   const deleteProduct = async (id) => {
// //     await axios.delete(`${API_URL}/product/${id}`);
// //     setProducts(products.filter((p) => p._id !== id));
// //   };

// //   return (
// //     <MainLayout>
// //       <div className="p-6 bg-gray-50 min-h-screen">
// //       <h2 className="text-3xl font-bold mb-6 text-green-700">
// //         Tableau de bord Admin
// //       </h2>

// //       {/* 📊 Stats */}
// //       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
// //         <div className="bg-white p-6 rounded-2xl shadow-md text-center">
// //           <h4 className="text-lg font-semibold text-gray-600">Utilisateurs</h4>
// //           <p className="text-3xl font-bold text-green-600">{stats.users}</p>
// //         </div>
// //         <div className="bg-white p-6 rounded-2xl shadow-md text-center">
// //           <h4 className="text-lg font-semibold text-gray-600">Produits</h4>
// //           <p className="text-3xl font-bold text-green-600">{stats.products}</p>
// //         </div>
// //         <div className="bg-white p-6 rounded-2xl shadow-md text-center">
// //           <h4 className="text-lg font-semibold text-gray-600">Commandes</h4>
// //           <p className="text-3xl font-bold text-green-600">{stats.orders}</p>
// //         </div>
// //       </div>

// //       {/* 👥 Liste des utilisateurs */}
// //       <h3 className="text-2xl font-semibold mt-6 mb-4 text-gray-700">
// //         Utilisateurs
// //       </h3>
// //       <ul className="space-y-3">
// //         {users.map((u) => (
// //           <li
// //             key={u._id}
// //             className="flex justify-between items-center bg-white shadow p-3 rounded-xl"
// //           >
// //             <span className="font-medium text-gray-800">
// //               {u.pseudo} <span className="text-sm text-gray-500">({u.role})</span>
// //             </span>
// //             <button
// //               onClick={() => deleteUser(u._id)}
// //               className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
// //             >
// //               Supprimer
// //             </button>
// //           </li>
// //         ))}
// //       </ul>

// //       {/* 🛒 Liste des produits */}
// //       <h3 className="text-2xl font-semibold mt-10 mb-4 text-gray-700">
// //         Produits
// //       </h3>
// //       <ul className="space-y-3">
// //         {products.map((p) => (
// //           <li
// //             key={p._id}
// //             className="flex justify-between items-center bg-white shadow p-3 rounded-xl"
// //           >
// //             <span className="font-medium text-gray-800">
// //               {p.name} -{" "}
// //               <span className="text-sm text-gray-500">{p.price} GNF</span>
// //             </span>
// //             <button
// //               onClick={() => deleteProduct(p._id)}
// //               className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl"
// //             >
// //               Supprimer
// //             </button>
// //           </li>
// //         ))}
// //       </ul>
// //     </div>
// //     </MainLayout>
// //   );
// // }

// // export default AdminDashboard;


// // amelioration du design

// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";

// const API_URL = "http://localhost:5000/api/admin";

// function AdminDashboard() {
//   const { user } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
//   const [activeTab, setActiveTab] = useState("stats");
//   const [loading, setLoading] = useState({
//     stats: true,
//     users: true,
//     products: true
//   });

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading({ stats: true, users: true, products: true });
      
//       // 📊 Récupérer stats
//       const statsResponse = await axios.get(`${API_URL}/stats`);
//       setStats(statsResponse.data);
//       setLoading(prev => ({ ...prev, stats: false }));

//       // 👥 Récupérer utilisateurs
//       const usersResponse = await axios.get(`${API_URL}/users`);
//       setUsers(usersResponse.data);
//       setLoading(prev => ({ ...prev, users: false }));

//       // 🛒 Récupérer produits
//       const productsResponse = await axios.get(`${API_URL}/products`);
//       setProducts(productsResponse.data);
//       setLoading(prev => ({ ...prev, products: false }));

//     } catch (error) {
//       console.error("Erreur lors du chargement des données:", error);
//       setLoading({ stats: false, users: false, products: false });
//     }
//   };

//   const deleteUser = async (id) => {
//     if (window.confirm("Êtes-vous sûr de vouloir supprimer cet utilisateur ?")) {
//       try {
//         await axios.delete(`${API_URL}/user/${id}`);
//         setUsers(users.filter((u) => u._id !== id));
//       } catch (error) {
//         console.error("Erreur lors de la suppression:", error);
//       }
//     }
//   };

//   const deleteProduct = async (id) => {
//     if (window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
//       try {
//         await axios.delete(`${API_URL}/product/${id}`);
//         setProducts(products.filter((p) => p._id !== id));
//       } catch (error) {
//         console.error("Erreur lors de la suppression:", error);
//       }
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "admin": return "bg-purple-100 text-purple-800";
//       case "producteur": return "bg-blue-100 text-blue-800";
//       default: return "bg-green-100 text-green-800";
//     }
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           {/* En-tête */}
//           <div className="mb-8">
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//               Tableau de bord Administrateur
//             </h1>
//             <p className="text-gray-600">
//               Gestion complète de la plateforme Wondima
//             </p>
//           </div>

//           {/* Navigation par onglets */}
//           <div className="bg-white rounded-2xl shadow-sm mb-8 overflow-hidden">
//             <nav className="flex flex-wrap border-b border-gray-200">
//               <button
//                 onClick={() => setActiveTab("stats")}
//                 className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
//                   activeTab === "stats"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 📊 Statistiques
//               </button>
//               <button
//                 onClick={() => setActiveTab("users")}
//                 className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
//                   activeTab === "users"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 👥 Utilisateurs ({users.length})
//               </button>
//               <button
//                 onClick={() => setActiveTab("products")}
//                 className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
//                   activeTab === "products"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 🛒 Produits ({products.length})
//               </button>
//             </nav>
//           </div>

//           {/* Contenu des onglets */}
//           <div className="bg-white rounded-2xl shadow-lg p-6">
//             {activeTab === "stats" && (
//               <div>
//                 <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//                   Statistiques de la plateforme
//                 </h2>
//                 {loading.stats ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                     <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 text-center">
//                       <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
//                         <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
//                         </svg>
//                       </div>
//                       <h4 className="text-lg font-semibold text-gray-600 mb-2">Utilisateurs</h4>
//                       <p className="text-3xl font-bold text-green-600">{stats.users}</p>
//                     </div>
//                     <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 text-center">
//                       <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
//                         <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
//                         </svg>
//                       </div>
//                       <h4 className="text-lg font-semibold text-gray-600 mb-2">Produits</h4>
//                       <p className="text-3xl font-bold text-blue-600">{stats.products}</p>
//                     </div>
//                     <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 text-center">
//                       <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
//                         <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                         </svg>
//                       </div>
//                       <h4 className="text-lg font-semibold text-gray-600 mb-2">Commandes</h4>
//                       <p className="text-3xl font-bold text-purple-600">{stats.orders}</p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {activeTab === "users" && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     Gestion des utilisateurs
//                   </h2>
//                   <span className="text-sm text-gray-500">
//                     {users.length} utilisateur(s) trouvé(s)
//                   </span>
//                 </div>
//                 {loading.users ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : (
//                   <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
//                     <table className="min-w-full divide-y divide-gray-200">
//                       <thead className="bg-gray-50">
//                         <tr>
//                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Utilisateur
//                           </th>
//                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Rôle
//                           </th>
//                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Email
//                           </th>
//                           <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Actions
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody className="bg-white divide-y divide-gray-200">
//                         {users.map((u) => (
//                           <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
//                             <td className="px-6 py-4 whitespace-nowrap">
//                               <div className="flex items-center">
//                                 <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
//                                   <span className="font-medium text-green-800">
//                                     {u.pseudo?.charAt(0).toUpperCase()}
//                                   </span>
//                                 </div>
//                                 <div className="ml-4">
//                                   <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
//                                 </div>
//                               </div>
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap">
//                               <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
//                                 {u.role}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                               {u.email}
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                               <button
//                                 onClick={() => deleteUser(u._id)}
//                                 className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50"
//                               >
//                                 Supprimer
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>
//             )}

//             {activeTab === "products" && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     Gestion des produits
//                   </h2>
//                   <span className="text-sm text-gray-500">
//                     {products.length} produit(s) trouvé(s)
//                   </span>
//                 </div>
//                 {loading.products ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {products.map((p) => (
//                       <div key={p._id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
//                         <div className="flex justify-between items-start mb-3">
//                           <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
//                           <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
//                         </div>
//                         {p.description && (
//                           <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
//                         )}
//                         <div className="flex justify-between items-center">
//                           <span className="text-xs text-gray-500">
//                             Catégorie: {p.category || "Non spécifiée"}
//                           </span>
//                           <button
//                             onClick={() => deleteProduct(p._id)}
//                             className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50 text-sm"
//                           >
//                             Supprimer
//                           </button>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default AdminDashboard;

// sans pop up

// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";

// const API_URL = "http://localhost:5000/api/admin";

// function AdminDashboard() {
//   const { user } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
//   const [activeTab, setActiveTab] = useState("stats");
//   const [loading, setLoading] = useState({
//     stats: true,
//     users: true,
//     products: true
//   });
//   const [deletingItem, setDeletingItem] = useState({ type: null, id: null });

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading({ stats: true, users: true, products: true });
      
//       // 📊 Récupérer stats
//       const statsResponse = await axios.get(`${API_URL}/stats`);
//       setStats(statsResponse.data);
//       setLoading(prev => ({ ...prev, stats: false }));

//       // 👥 Récupérer utilisateurs
//       const usersResponse = await axios.get(`${API_URL}/users`);
//       setUsers(usersResponse.data);
//       setLoading(prev => ({ ...prev, users: false }));

//       // 🛒 Récupérer produits
//       const productsResponse = await axios.get(`${API_URL}/products`);
//       setProducts(productsResponse.data);
//       setLoading(prev => ({ ...prev, products: false }));

//     } catch (error) {
//       console.error("Erreur lors du chargement des données:", error);
//       setLoading({ stats: false, users: false, products: false });
//     }
//   };

//   const startDelete = (type, id) => {
//     setDeletingItem({ type, id });
//   };

//   const cancelDelete = () => {
//     setDeletingItem({ type: null, id: null });
//   };

//   const confirmDelete = async () => {
//     const { type, id } = deletingItem;
//     try {
//       if (type === "user") {
//         await axios.delete(`${API_URL}/user/${id}`);
//         setUsers(users.filter((u) => u._id !== id));
//       } else if (type === "product") {
//         await axios.delete(`${API_URL}/product/${id}`);
//         setProducts(products.filter((p) => p._id !== id));
//       }
//     } catch (error) {
//       console.error("Erreur lors de la suppression:", error);
//     } finally {
//       setDeletingItem({ type: null, id: null });
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "admin": return "bg-purple-100 text-purple-800";
//       case "producteur": return "bg-blue-100 text-blue-800";
//       default: return "bg-green-100 text-green-800";
//     }
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 py-8 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           {/* En-tête */}
//           <div className="mb-8">
//             <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-2">
//               Tableau de bord Administrateur
//             </h1>
//             <p className="text-gray-600">
//               Gestion complète de la plateforme Wondima
//             </p>
//           </div>

//           {/* Navigation par onglets */}
//           <div className="bg-white rounded-2xl shadow-sm mb-8 overflow-hidden">
//             <nav className="flex flex-wrap border-b border-gray-200">
//               <button
//                 onClick={() => setActiveTab("stats")}
//                 className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
//                   activeTab === "stats"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 📊 Statistiques
//               </button>
//               <button
//                 onClick={() => setActiveTab("users")}
//                 className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
//                   activeTab === "users"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 👥 Utilisateurs ({users.length})
//               </button>
//               <button
//                 onClick={() => setActiveTab("products")}
//                 className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
//                   activeTab === "products"
//                     ? "text-green-600 border-b-2 border-green-600"
//                     : "text-gray-500 hover:text-gray-700"
//                 }`}
//               >
//                 🛒 Produits ({products.length})
//               </button>
//             </nav>
//           </div>

//           {/* Contenu des onglets */}
//           <div className="bg-white rounded-2xl shadow-lg p-6">
//             {activeTab === "stats" && (
//               <div>
//                 <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//                   Statistiques de la plateforme
//                 </h2>
//                 {loading.stats ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                     <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 text-center">
//                       <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
//                         <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
//                         </svg>
//                       </div>
//                       <h4 className="text-lg font-semibold text-gray-600 mb-2">Utilisateurs</h4>
//                       <p className="text-3xl font-bold text-green-600">{stats.users}</p>
//                     </div>
//                     <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 text-center">
//                       <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
//                         <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
//                         </svg>
//                       </div>
//                       <h4 className="text-lg font-semibold text-gray-600 mb-2">Produits</h4>
//                       <p className="text-3xl font-bold text-blue-600">{stats.products}</p>
//                     </div>
//                     <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 text-center">
//                       <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
//                         <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                         </svg>
//                       </div>
//                       <h4 className="text-lg font-semibold text-gray-600 mb-2">Commandes</h4>
//                       <p className="text-3xl font-bold text-purple-600">{stats.orders}</p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {activeTab === "users" && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     Gestion des utilisateurs
//                   </h2>
//                   <span className="text-sm text-gray-500">
//                     {users.length} utilisateur(s) trouvé(s)
//                   </span>
//                 </div>
//                 {loading.users ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : (
//                   <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
//                     <table className="min-w-full divide-y divide-gray-200">
//                       <thead className="bg-gray-50">
//                         <tr>
//                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Utilisateur
//                           </th>
//                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Rôle
//                           </th>
//                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Email
//                           </th>
//                           <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                             Actions
//                           </th>
//                         </tr>
//                       </thead>
//                       <tbody className="bg-white divide-y divide-gray-200">
//                         {users.map((u) => (
//                           <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
//                             <td className="px-6 py-4 whitespace-nowrap">
//                               <div className="flex items-center">
//                                 <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
//                                   <span className="font-medium text-green-800">
//                                     {u.pseudo?.charAt(0).toUpperCase()}
//                                   </span>
//                                 </div>
//                                 <div className="ml-4">
//                                   <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
//                                 </div>
//                               </div>
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap">
//                               <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
//                                 {u.role}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                               {u.email}
//                             </td>
//                             <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                               {deletingItem.type === "user" && deletingItem.id === u._id ? (
//                                 <div className="flex items-center justify-end space-x-2">
//                                   <span className="text-xs text-red-600 mr-2">Confirmer?</span>
//                                   <button
//                                     onClick={confirmDelete}
//                                     className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                   >
//                                     Oui
//                                   </button>
//                                   <button
//                                     onClick={cancelDelete}
//                                     className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                   >
//                                     Non
//                                   </button>
//                                 </div>
//                               ) : (
//                                 <button
//                                   onClick={() => startDelete("user", u._id)}
//                                   className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50"
//                                 >
//                                   Supprimer
//                                 </button>
//                               )}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>
//             )}

//             {activeTab === "products" && (
//               <div>
//                 <div className="flex justify-between items-center mb-6">
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     Gestion des produits
//                   </h2>
//                   <span className="text-sm text-gray-500">
//                     {products.length} produit(s) trouvé(s)
//                   </span>
//                 </div>
//                 {loading.products ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {products.map((p) => (
//                       <div key={p._id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
//                         <div className="flex justify-between items-start mb-3">
//                           <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
//                           <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
//                         </div>
//                         {p.description && (
//                           <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
//                         )}
//                         <div className="flex justify-between items-center">
//                           <span className="text-xs text-gray-500">
//                             Catégorie: {p.category || "Non spécifiée"}
//                           </span>
//                           <div>
//                             {deletingItem.type === "product" && deletingItem.id === p._id ? (
//                               <div className="flex items-center space-x-2">
//                                 <span className="text-xs text-red-600 mr-1">Confirmer?</span>
//                                 <button
//                                   onClick={confirmDelete}
//                                   className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                 >
//                                   Oui
//                                 </button>
//                                 <button
//                                   onClick={cancelDelete}
//                                   className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                 >
//                                   Non
//                                 </button>
//                               </div>
//                             ) : (
//                               <button
//                                 onClick={() => startDelete("product", p._id)}
//                                 className="text-red-600 hover:text-red-900 transition-colors duration-200 px-2 py-1 rounded text-sm hover:bg-red-50"
//                               >
//                                 Supprimer
//                               </button>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default AdminDashboard;

// navigation fixe


// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";

// const API_URL = "http://localhost:5000/api/admin";

// function AdminDashboard() {
//   const { user } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState({ users: 0, products: 0, orders: 0 });
//   const [activeTab, setActiveTab] = useState("stats");
//   const [loading, setLoading] = useState({
//     stats: true,
//     users: true,
//     products: true
//   });
//   const [deletingItem, setDeletingItem] = useState({ type: null, id: null });

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading({ stats: true, users: true, products: true });
      
//       // 📊 Récupérer stats
//       const statsResponse = await axios.get(`${API_URL}/stats`);
//       setStats(statsResponse.data);
//       setLoading(prev => ({ ...prev, stats: false }));

//       // 👥 Récupérer utilisateurs
//       const usersResponse = await axios.get(`${API_URL}/users`);
//       setUsers(usersResponse.data);
//       setLoading(prev => ({ ...prev, users: false }));

//       // 🛒 Récupérer produits
//       const productsResponse = await axios.get(`${API_URL}/products`);
//       setProducts(productsResponse.data);
//       setLoading(prev => ({ ...prev, products: false }));

//     } catch (error) {
//       console.error("Erreur lors du chargement des données:", error);
//       setLoading({ stats: false, users: false, products: false });
//     }
//   };

//   const startDelete = (type, id) => {
//     setDeletingItem({ type, id });
//   };

//   const cancelDelete = () => {
//     setDeletingItem({ type: null, id: null });
//   };

//   const confirmDelete = async () => {
//     const { type, id } = deletingItem;
//     try {
//       if (type === "user") {
//         await axios.delete(`${API_URL}/user/${id}`);
//         setUsers(users.filter((u) => u._id !== id));
//       } else if (type === "product") {
//         await axios.delete(`${API_URL}/product/${id}`);
//         setProducts(products.filter((p) => p._id !== id));
//       }
//     } catch (error) {
//       console.error("Erreur lors de la suppression:", error);
//     } finally {
//       setDeletingItem({ type: null, id: null });
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "admin": return "bg-purple-100 text-purple-800";
//       case "producteur": return "bg-blue-100 text-blue-800";
//       default: return "bg-green-100 text-green-800";
//     }
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
//         {/* Navigation fixe en haut */}
//         <div className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center py-4">
//               <div>
//                 <h1 className="text-xl md:text-2xl font-bold text-green-800">
//                   Tableau de bord Administrateur
//                 </h1>
//                 <p className="text-xs md:text-sm text-gray-600 hidden md:block">
//                   Gestion complète de la plateforme Wondima
//                 </p>
//               </div>
              
//               <nav className="flex space-x-1">
//                 <button
//                   onClick={() => setActiveTab("stats")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "stats"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   📊 Stats
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("users")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "users"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   👥 Utilisateurs
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "products"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   🛒 Produits
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </div>

//         {/* Contenu principal avec padding pour compenser la navigation fixe */}
//         <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-7xl mx-auto">
//             {/* Contenu des onglets */}
//             <div className="bg-white rounded-2xl shadow-lg p-6">
//               {activeTab === "stats" && (
//                 <div>
//                   <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//                     Statistiques de la plateforme
//                   </h2>
//                   {loading.stats ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                       <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 text-center">
//                         <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
//                           <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 极 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a极 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
//                           </svg>
//                         </div>
//                         <h4 className="text-lg font-semibold text-gray-600 mb-2">Utilisateurs</h4>
//                         <p className="text-3xl font-bold text-green-600">{stats.users}</p>
//                       </div>
//                       <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 text-center">
//                         <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
//                           <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7极10l8 4"></path>
//                           </svg>
//                         </div>
//                         <h4 className="text-lg font-semib极 text-gray-600 mb-2">Produits</h4>
//                         <p className="text-3xl font-bold text-blue-600">{stats.products}</p>
//                       </div>
//                       <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 text-center">
//                         <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
//                           <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                           </svg>
//                         </div>
//                         <h4 className="text-lg font-semibold text-gray-600 mb-2">Commandes</h4>
//                         <p className="text-3xl font-bold text-purple-600">{stats.orders}</p>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {activeTab === "users" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">
//                       Gestion des utilisateurs
//                     </h2>
//                     <span className="text-sm text-gray-500">
//                       {users.length} utilisateur(s) trouvé(s)
//                     </span>
//                   </div>
//                   {loading.users ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
//                       <table className="min-w-full divide-y divide-gray-200">
//                         <thead className="bg-gray-50">
//                           <tr>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Utilisateur
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Rôle
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Email
//                             </th>
//                             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Actions
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="bg-white divide-y divide-gray-200">
//                           {users.map((u) => (
//                             <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <div className="flex items-center">
//                                   <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
//                                     <span className="font-medium text-green-800">
//                                       {u.pseudo?.charAt(0).toUpperCase()}
//                                     </span>
//                                   </div>
//                                   <div className="ml-4">
//                                     <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
//                                   </div>
//                                 </div>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
//                                   {u.role}
//                                 </span>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                                 {u.email}
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                                 {deletingItem.type === "user" && deletingItem.id === u._id ? (
//                                   <div className="flex items-center justify-end space-x-2">
//                                     <span className="text-xs text-red-600 mr-2">Confirmer?</span>
//                                     <button
//                                       onClick={confirmDelete}
//                                       className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                     >
//                                       Oui
//                                     </button>
//                                     <button
//                                       onClick={cancelDelete}
//                                       className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                     >
//                                       Non
//                                     </button>
//                                   </div>
//                                 ) : (
//                                   <button
//                                     onClick={() => startDelete("user", u._id)}
//                                     className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50"
//                                   >
//                                     Supprimer
//                                   </button>
//                                 )}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {activeTab === "products" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">
//                       Gestion des produits
//                     </h2>
//                     <span className="text-sm text-gray-500">
//                       {products.length} produit(s) trouvé(s)
//                     </span>
//                   </div>
//                   {loading.products ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                       {products.map((p) => (
//                         <div key={p._id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
//                           <div className="flex justify-between items-start mb-3">
//                             <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
//                             <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
//                           </div>
//                           {p.description && (
//                             <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
//                           )}
//                           <div className="flex justify-between items-center">
//                             <span className="text-xs text-gray-500">
//                               Catégorie: {p.category || "Non spécifiée"}
//                             </span>
//                             <div>
//                               {deletingItem.type === "product" && deletingItem.id === p._id ? (
//                                 <div className="flex items-center space-x-2">
//                                   <span className="text-xs text-red-600 mr-1">Confirmer?</span>
//                                   <button
//                                     onClick={confirmDelete}
//                                     className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                   >
//                                     Oui
//                                   </button>
//                                   <button
//                                     onClick={cancelDelete}
//                                     className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                   >
//                                     Non
//                                   </button>
//                               </div>
//                               ) : (
//                                 <button
//                                   onClick={() => startDelete("product", p._id)}
//                                   className="text-red-600 hover:text-red-900 transition-colors duration-200 px-2 py-1 rounded text-sm hover:bg-red-50"
//                                 >
//                                   Supprimer
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default AdminDashboard;


// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   LineElement,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend,
// } from 'chart.js';
// import { Bar, Doughnut, Line } from 'react-chartjs-2';

// // Enregistrer les composants de Chart.js
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   LineElement,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const API_URL = "http://localhost:5000/api/admin";

// function AdminDashboard() {
//   const { user } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState({ 
//     users: 0, 
//     products: 0, 
//     orders: 0,
//     // Nouvelles données pour les graphiques
//     usersByRole: { client: 0, producteur: 0, admin: 0 },
//     productsByCategory: {},
//     ordersByMonth: Array(12).fill(0)
//   });
//   const [activeTab, setActiveTab] = useState("stats");
//   const [loading, setLoading] = useState({
//     stats: true,
//     users: true,
//     products: true
//   });
//   const [deletingItem, setDeletingItem] = useState({ type: null, id: null });

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading({ stats: true, users: true, products: true });
      
//       // 📊 Récupérer stats
//       const statsResponse = await axios.get(`${API_URL}/stats`);
//       setStats(statsResponse.data);
//       setLoading(prev => ({ ...prev, stats: false }));

//       // 👥 Récupérer utilisateurs
//       const usersResponse = await axios.get(`${API_URL}/users`);
//       setUsers(usersResponse.data);
//       setLoading(prev => ({ ...prev, users: false }));

//       // 🛒 Récupérer produits
//       const productsResponse = await axios.get(`${API_URL}/products`);
//       setProducts(productsResponse.data);
//       setLoading(prev => ({ ...prev, products: false }));

//     } catch (error) {
//       console.error("Erreur lors du chargement des données:", error);
//       setLoading({ stats: false, users: false, products: false });
//     }
//   };

//   const startDelete = (type, id) => {
//     setDeletingItem({ type, id });
//   };

//   const cancelDelete = () => {
//     setDeletingItem({ type: null, id: null });
//   };

//   const confirmDelete = async () => {
//     const { type, id } = deletingItem;
//     try {
//       if (type === "user") {
//         await axios.delete(`${API_URL}/user/${id}`);
//         setUsers(users.filter((u) => u._id !== id));
//       } else if (type === "product") {
//         await axios.delete(`${API_URL}/product/${id}`);
//         setProducts(products.filter((p) => p._id !== id));
//       }
//     } catch (error) {
//       console.error("Erreur lors de la suppression:", error);
//     } finally {
//       setDeletingItem({ type: null, id: null });
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "admin": return "bg-purple-100 text-purple-800";
//       case "producteur": return "bg-blue-100 text-blue-800";
//       default: return "bg-green-100 text-green-800";
//     }
//   };

//   // Options et données pour le graphique à barres (Utilisateurs par rôle)
//   const usersByRoleOptions = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       title: {
//         display: true,
//         text: 'Répartition des utilisateurs par rôle',
//       },
//     },
//   };

//   const usersByRoleData = {
//     labels: ['Clients', 'Producteurs', 'Administrateurs'],
//     datasets: [
//       {
//         label: 'Nombre d\'utilisateurs',
//         data: [stats.usersByRole.client, stats.usersByRole.producteur, stats.usersByRole.admin],
//         backgroundColor: [
//           'rgba(75, 192, 192, 0.6)',
//           'rgba(54, 162, 235, 0.6)',
//           'rgba(153, 102, 255, 0.6)',
//         ],
//         borderColor: [
//           'rgba(75, 192, 192, 1)',
//           'rgba(54, 162, 235, 1)',
//           'rgba(153, 102, 255, 1)',
//         ],
//         borderWidth: 1,
//       },
//     ],
//   };

//   // Options et données pour le graphique en anneau (Produits par catégorie)
//   const productsByCategoryOptions = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       title: {
//         display: true,
//         text: 'Répartition des produits par catégorie',
//       },
//     },
//   };

//   const productsByCategoryData = {
//     labels: Object.keys(stats.productsByCategory),
//     datasets: [
//       {
//         label: 'Nombre de produits',
//         data: Object.values(stats.productsByCategory),
//         backgroundColor: [
//           'rgba(255, 99, 132, 0.6)',
//           'rgba(54, 162, 235, 0.6)',
//           'rgba(255, 206, 86, 0.6)',
//           'rgba(75, 192, 192, 0.6)',
//           'rgba(153, 102, 255, 0.6)',
//           'rgba(255, 159, 64, 0.6)',
//         ],
//         borderColor: [
//           'rgba(255, 99, 132, 1)',
//           'rgba(54, 162, 235, 1)',
//           'rgba(255, 206, 86, 1)',
//           'rgba(75, 192, 192, 1)',
//           'rgba(153, 102, 255, 1)',
//           'rgba(255, 159, 64, 1)',
//         ],
//         borderWidth: 1,
//       },
//     ],
//   };

//   // Options et données pour le graphique linéaire (Commandes par mois)
//   const ordersByMonthOptions = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'top',
//       },
//       title: {
//         display: true,
//         text: 'Évolution des commandes sur l\'année',
//       },
//     },
//   };

//   const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
//   const ordersByMonthData = {
//     labels: months,
//     datasets: [
//       {
//         label: 'Nombre de commandes',
//         data: stats.ordersByMonth,
//         borderColor: 'rgba(75, 192, 192, 1)',
//         backgroundColor: 'rgba(75, 192, 192, 0.2)',
//         tension: 0.3,
//         fill: true,
//       },
//     ],
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
//         {/* Navigation fixe en haut */}
//         <div className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center py-4">
//               <div>
//                 <h1 className="text-xl md:text-2xl font-bold text-green-800">
//                   Tableau de bord Administrateur
//                 </h1>
//                 <p className="text-xs md:text-sm text-gray-600 hidden md:block">
//                   Gestion complète de la plateforme Wondima
//                 </p>
//               </div>
              
//               <nav className="flex space-x-1">
//                 <button
//                   onClick={() => setActiveTab("stats")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "stats"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   📊 Stats
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("users")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "users"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   👥 Utilisateurs
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "products"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   🛒 Produits
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </div>

//         {/* Contenu principal avec padding pour compenser la navigation fixe */}
//         <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-7xl mx-auto">
//             {/* Contenu des onglets */}
//             <div className="bg-white rounded-2xl shadow-lg p-6">
//               {activeTab === "stats" && (
//                 <div>
//                   <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//                     Statistiques de la plateforme
//                   </h2>
//                   {loading.stats ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                         <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 text-center">
//                           <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
//                             <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 极 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a极 6 0 00-9-5.197m13.5-9a2.25 2.25 极 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semibold text-gray-600 mb-2">Utilisateurs</h4>
//                           <p className="text-3xl font-bold text-green-600">{stats.users}</p>
//                         </div>
//                         <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 text-center">
//                           <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
//                             <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 极 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7极10l8 4"></path>
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semib极 text-gray-600 mb-2">Produits</h4>
//                           <p className="text-3xl font-bold text-blue-600">{stats.products}</p>
//                         </div>
//                         <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 text-center">
//                           <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
//                             <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semibold text-gray-600 mb-2">Commandes</h4>
//                           <p className="text-3xl font-bold text-purple-600">{stats.orders}</p>
//                         </div>
//                       </div>

//                       {/* Section des graphiques */}
//                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                         {/* Graphique à barres - Utilisateurs par rôle */}
//                         <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
//                           <Bar options={usersByRoleOptions} data={usersByRoleData} />
//                         </div>

//                         {/* Graphique en anneau - Produits par catégorie */}
//                         <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
//                           <Doughnut options={productsByCategoryOptions} data={productsByCategoryData} />
//                         </div>
//                       </div>

//                       {/* Graphique linéaire - Commandes par mois */}
//                       <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
//                         <Line options={ordersByMonthOptions} data={ordersByMonthData} />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               )}

//               {activeTab === "users" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">
//                       Gestion des utilisateurs
//                     </h2>
//                     <span className="text-sm text-gray-500">
//                       {users.length} utilisateur(s) trouvé(s)
//                     </span>
//                   </div>
//                   {loading.users ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
//                       <table className="min-w-full divide-y divide-gray-200">
//                         <thead className="bg-gray-50">
//                           <tr>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Utilisateur
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Rôle
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Email
//                             </th>
//                             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Actions
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="bg-white divide-y divide-gray-200">
//                           {users.map((u) => (
//                             <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <div className="flex items-center">
//                                   <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
//                                     <span className="font-medium text-green-800">
//                                       {u.pseudo?.charAt(0).toUpperCase()}
//                                     </span>
//                                   </div>
//                                   <div className="ml-4">
//                                     <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
//                                   </div>
//                                 </div>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
//                                   {u.role}
//                                 </span>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                                 {u.email}
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                                 {deletingItem.type === "user" && deletingItem.id === u._id ? (
//                                   <div className="flex items-center justify-end space-x-2">
//                                     <span className="text-xs text-red-600 mr-2">Confirmer?</span>
//                                     <button
//                                       onClick={confirmDelete}
//                                       className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                     >
//                                       Oui
//                                     </button>
//                                     <button
//                                       onClick={cancelDelete}
//                                       className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                     >
//                                       Non
//                                     </button>
//                                   </div>
//                                 ) : (
//                                   <button
//                                     onClick={() => startDelete("user", u._id)}
//                                     className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50"
//                                   >
//                                     Supprimer
//                                   </button>
//                                 )}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {activeTab === "products" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semib极 text-gray-800">
//                       Gestion des produits
//                     </h2>
//                     <span className="text-sm text-gray-500">
//                       {products.length} produit(s) trouvé(s)
//                     </span>
//                   </div>
//                   {loading.products ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                       {products.map((p) => (
//                         <div key={p._id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
//                           <div className="flex justify-between items-start mb-3">
//                             <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
//                             <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
//                           </div>
//                           {p.description && (
//                             <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
//                           )}
//                           <div className="flex justify-between items-center">
//                             <span className="text-xs text-gray-500">
//                               Catégorie: {p.category || "Non spécifiée"}
//                             </span>
//                             <div>
//                               {deletingItem.type === "product" && deletingItem.id === p._id ? (
//                                 <div className="flex items-center space-x-2">
//                                   <span className="text-xs text-red-600 mr-1">Confirmer?</span>
//                                   <button
//                                     onClick={confirmDelete}
//                                     className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                   >
//                                     Oui
//                                   </button>
//                                   <button
//                                     onClick={cancelDelete}
//                                     className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                   >
//                                     Non
//                                   </button>
//                               </div>
//                               ) : (
//                                 <button
//                                   onClick={() => startDelete("product", p._id)}
//                                   className="text-red-600 hover:text-red-900 transition-colors duration-200 px-2 py-1 rounded text-sm hover:bg-red-50"
//                                 >
//                                   Supprimer
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default AdminDashboard;

// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   LineElement,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import { Bar, Doughnut, Line } from "react-chartjs-2";

// // Enregistrer les composants de Chart.js
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   LineElement,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const API_URL = "http://localhost:5000/api/admin";

// function AdminDashboard() {
//   const { user } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState({
//     users: 0,
//     products: 0,
//     orders: 0,
//     usersByRole: { client: 0, producteur: 0, admin: 0 },
//     productsByCategory: {},
//     ordersByMonth: Array(12).fill(0),
//   });
//   const [activeTab, setActiveTab] = useState("stats");
//   const [loading, setLoading] = useState({
//     stats: true,
//     users: true,
//     products: true,
//   });
//   const [deletingItem, setDeletingItem] = useState({ type: null, id: null });

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading({ stats: true, users: true, products: true });

//       // 📊 Récupérer stats
//       const statsResponse = await axios.get(`${API_URL}/stats`);
//       const statsData = statsResponse.data || {};
//       setStats({
//         users: statsData.users || 0,
//         products: statsData.products || 0,
//         orders: statsData.orders || 0,
//         usersByRole: statsData.usersByRole || { client: 0, producteur: 0, admin: 0 },
//         productsByCategory: statsData.productsByCategory || {},
//         ordersByMonth: statsData.ordersByMonth || Array(12).fill(0),
//       });
//       setLoading((prev) => ({ ...prev, stats: false }));

//       // 👥 Récupérer utilisateurs
//       const usersResponse = await axios.get(`${API_URL}/users`);
//       setUsers(usersResponse.data || []);
//       setLoading((prev) => ({ ...prev, users: false }));

//       // 🛒 Récupérer produits
//       const productsResponse = await axios.get(`${API_URL}/products`);
//       setProducts(productsResponse.data || []);
//       setLoading((prev) => ({ ...prev, products: false }));
//     } catch (error) {
//       console.error("Erreur lors du chargement des données:", error);
//       setLoading({ stats: false, users: false, products: false });
//     }
//   };

//   const startDelete = (type, id) => {
//     setDeletingItem({ type, id });
//   };

//   const cancelDelete = () => {
//     setDeletingItem({ type: null, id: null });
//   };

//   const confirmDelete = async () => {
//     const { type, id } = deletingItem;
//     try {
//       if (type === "user") {
//         await axios.delete(`${API_URL}/user/${id}`);
//         setUsers(users.filter((u) => u._id !== id));
//       } else if (type === "product") {
//         await axios.delete(`${API_URL}/product/${id}`);
//         setProducts(products.filter((p) => p._id !== id));
//       }
//     } catch (error) {
//       console.error("Erreur lors de la suppression:", error);
//     } finally {
//       setDeletingItem({ type: null, id: null });
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "admin":
//         return "bg-purple-100 text-purple-800";
//       case "producteur":
//         return "bg-blue-100 text-blue-800";
//       default:
//         return "bg-green-100 text-green-800";
//     }
//   };

//   // Sécurisation des données pour les graphiques
//   const safeUsersByRole = stats.usersByRole || { client: 0, producteur: 0, admin: 0 };
//   const safeProductsByCategory = stats.productsByCategory || {};
//   const safeOrdersByMonth = stats.ordersByMonth || Array(12).fill(0);

//   const usersByRoleOptions = {
//     responsive: true,
//     plugins: {
//       legend: { position: "top" },
//       title: { display: true, text: "Répartition des utilisateurs par rôle" },
//     },
//   };

//   const usersByRoleData = {
//     labels: ["Clients", "Producteurs", "Administrateurs"],
//     datasets: [
//       {
//         label: "Nombre d'utilisateurs",
//         data: [safeUsersByRole.client, safeUsersByRole.producteur, safeUsersByRole.admin],
//         backgroundColor: [
//           "rgba(75, 192, 192, 0.6)",
//           "rgba(54, 162, 235, 0.6)",
//           "rgba(153, 102, 255, 0.6)",
//         ],
//         borderColor: [
//           "rgba(75, 192, 192, 1)",
//           "rgba(54, 162, 235, 1)",
//           "rgba(153, 102, 255, 1)",
//         ],
//         borderWidth: 1,
//       },
//     ],
//   };

//   const productsByCategoryOptions = {
//     responsive: true,
//     plugins: {
//       legend: { position: "top" },
//       title: { display: true, text: "Répartition des produits par catégorie" },
//     },
//   };

//   const productsByCategoryData = {
//     labels: Object.keys(safeProductsByCategory),
//     datasets: [
//       {
//         label: "Nombre de produits",
//         data: Object.values(safeProductsByCategory),
//         backgroundColor: [
//           "rgba(255, 99, 132, 0.6)",
//           "rgba(54, 162, 235, 0.6)",
//           "rgba(255, 206, 86, 0.6)",
//           "rgba(75, 192, 192, 0.6)",
//           "rgba(153, 102, 255, 0.6)",
//           "rgba(255, 159, 64, 0.6)",
//         ],
//         borderColor: [
//           "rgba(255, 99, 132, 1)",
//           "rgba(54, 162, 235, 1)",
//           "rgba(255, 206, 86, 1)",
//           "rgba(75, 192, 192, 1)",
//           "rgba(153, 102, 255, 1)",
//           "rgba(255, 159, 64, 1)",
//         ],
//         borderWidth: 1,
//       },
//     ],
//   };

//   const ordersByMonthOptions = {
//     responsive: true,
//     plugins: {
//       legend: { position: "top" },
//       title: { display: true, text: "Évolution des commandes sur l'année" },
//     },
//   };

//   const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
//   const ordersByMonthData = {
//     labels: months,
//     datasets: [
//       {
//         label: "Nombre de commandes",
//         data: safeOrdersByMonth,
//         borderColor: "rgba(75, 192, 192, 1)",
//         backgroundColor: "rgba(75, 192, 192, 0.2)",
//         tension: 0.3,
//         fill: true,
//       },
//     ],
//   };

//   return (
//     <MainLayout>
//         <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
//         {/* Navigation fixe en haut */}
//         <div className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center py-4">
//               <div>
//                 <h1 className="text-xl md:text-2xl font-bold text-green-800">
//                   Tableau de bord Administrateur
//                 </h1>
//                 <p className="text-xs md:text-sm text-gray-600 hidden md:block">
//                   Gestion complète de la plateforme Wondima
//                 </p>
//               </div>

//               <nav className="flex space-x-1">
//                 <button
//                   onClick={() => setActiveTab("stats")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "stats"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   📊 Stats
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("users")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "users"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   👥 Utilisateurs
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
//                     activeTab === "products"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   🛒 Produits
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </div>

//         {/* Contenu principal avec padding pour compenser la navigation fixe */}
//         <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-7xl mx-auto">
//             {/* Contenu des onglets */}
//             <div className="bg-white rounded-2xl shadow-lg p-6">
//               {activeTab === "stats" && (
//                 <div>
//                   <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//                     Statistiques de la plateforme
//                   </h2>
//                   {loading.stats ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                         <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 text-center">
//                           <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
//                             <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 极 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a极 6 0 00-9-5.197m13.5-9a2.25 2.25 极 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semibold text-gray-600 mb-2">Utilisateurs</h4>
//                           <p className="text-3xl font-bold text-green-600">{stats.users}</p>
//                         </div>
//                         <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 text-center">
//                           <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
//                             <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 极 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7极10l8 4"></path>
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semib极 text-gray-600 mb-2">Produits</h4>
//                           <p className="text-3xl font-bold text-blue-600">{stats.products}</p>
//                         </div>
//                         <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 text-center">
//                           <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
//                             <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                             </svg>
//                           </div>
//                           <h4 className="text-lg font-semibold text-gray-600 mb-2">Commandes</h4>
//                           <p className="text-3xl font-bold text-purple-600">{stats.orders}</p>
//                         </div>
//                       </div>

//                       {/* Section des graphiques */}
//                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                         {/* Graphique à barres - Utilisateurs par rôle */}
//                         <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
//                           <Bar options={usersByRoleOptions} data={usersByRoleData} />
//                         </div>

//                         {/* Graphique en anneau - Produits par catégorie */}
//                         <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
//                           <Doughnut options={productsByCategoryOptions} data={productsByCategoryData} />
//                         </div>
//                       </div>

//                       {/* Graphique linéaire - Commandes par mois */}
//                       <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200">
//                         <Line options={ordersByMonthOptions} data={ordersByMonthData} />
//                       </div>
//                     </>
//                   )}
//                 </div>
//               )}

//               {activeTab === "users" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">
//                       Gestion des utilisateurs
//                     </h2>
//                     <span className="text-sm text-gray-500">
//                       {users.length} utilisateur(s) trouvé(s)
//                     </span>
//                   </div>
//                   {loading.users ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
//                       <table className="min-w-full divide-y divide-gray-200">
//                         <thead className="bg-gray-50">
//                           <tr>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Utilisateur
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Rôle
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Email
//                             </th>
//                             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Actions
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="bg-white divide-y divide-gray-200">
//                           {users.map((u) => (
//                             <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <div className="flex items-center">
//                                   <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
//                                     <span className="font-medium text-green-800">
//                                       {u.pseudo?.charAt(0).toUpperCase()}
//                                     </span>
//                                   </div>
//                                   <div className="ml-4">
//                                     <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
//                                   </div>
//                                 </div>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
//                                   {u.role}
//                                 </span>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                                 {u.email}
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                                 {deletingItem.type === "user" && deletingItem.id === u._id ? (
//                                   <div className="flex items-center justify-end space-x-2">
//                                     <span className="text-xs text-red-600 mr-2">Confirmer?</span>
//                                     <button
//                                       onClick={confirmDelete}
//                                       className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                     >
//                                       Oui
//                                     </button>
//                                     <button
//                                       onClick={cancelDelete}
//                                       className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                     >
//                                       Non
//                                     </button>
//                                   </div>
//                                 ) : (
//                                   <button
//                                     onClick={() => startDelete("user", u._id)}
//                                     className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50"
//                                   >
//                                     Supprimer
//                                   </button>
//                                 )}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {activeTab === "products" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semib极 text-gray-800">
//                       Gestion des produits
//                     </h2>
//                     <span className="text-sm text-gray-500">
//                       {products.length} produit(s) trouvé(s)
//                     </span>
//                   </div>
//                   {loading.products ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                       {products.map((p) => (
//                         <div key={p._id} className="bg-gray-50 rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-shadow duration-200">
//                           <div className="flex justify-between items-start mb-3">
//                             <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
//                             <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
//                           </div>
//                           {p.description && (
//                             <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
//                           )}
//                           <div className="flex justify-between items-center">
//                             <span className="text-xs text-gray-500">
//                               Catégorie: {p.category || "Non spécifiée"}
//                             </span>
//                             <div>
//                               {deletingItem.type === "product" && deletingItem.id === p._id ? (
//                                 <div className="flex items-center space-x-2">
//                                   <span className="text-xs text-red-600 mr-1">Confirmer?</span>
//                                   <button
//                                     onClick={confirmDelete}
//                                     className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
//                                   >
//                                     Oui
//                                   </button>
//                                   <button
//                                     onClick={cancelDelete}
//                                     className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs"
//                                   >
//                                     Non
//                                   </button>
//                               </div>
//                               ) : (
//                                 <button
//                                   onClick={() => startDelete("product", p._id)}
//                                   className="text-red-600 hover:text-red-900 transition-colors duration-200 px-2 py-1 rounded text-sm hover:bg-red-50"
//                                 >
//                                   Supprimer
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default AdminDashboard;


// import { useEffect, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   LineElement,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend,
// } from "chart.js";
// import { Bar, Doughnut, Line } from "react-chartjs-2";

// // Enregistrer les composants de Chart.js
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   ArcElement,
//   LineElement,
//   PointElement,
//   Title,
//   Tooltip,
//   Legend
// );

// const API_URL = "http://localhost:5000/api/admin";

// function AdminDashboard() {
//   const { user } = useAuth();
//   const [users, setUsers] = useState([]);
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState({
//     users: 0,
//     products: 0,
//     orders: 0,
//     usersByRole: { client: 0, producteur: 0, admin: 0 },
//     productsByCategory: {},
//     ordersByMonth: Array(12).fill(0),
//   });
//   const [activeTab, setActiveTab] = useState("stats");
//   const [loading, setLoading] = useState({
//     stats: true,
//     users: true,
//     products: true,
//   });
//   const [deletingItem, setDeletingItem] = useState({ type: null, id: null });

//   useEffect(() => {
//     if (user?.role === "admin") {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading({ stats: true, users: true, products: true });

//       // 📊 Récupérer stats
//       const statsResponse = await axios.get(`${API_URL}/stats`);
//       const statsData = statsResponse.data || {};
//       setStats({
//         users: statsData.users || 0,
//         products: statsData.products || 0,
//         orders: statsData.orders || 0,
//         usersByRole: statsData.usersByRole || { client: 0, producteur: 0, admin: 0 },
//         productsByCategory: statsData.productsByCategory || {},
//         ordersByMonth: statsData.ordersByMonth || Array(12).fill(0),
//       });
//       setLoading((prev) => ({ ...prev, stats: false }));

//       // 👥 Récupérer utilisateurs
//       const usersResponse = await axios.get(`${API_URL}/users`);
//       setUsers(usersResponse.data || []);
//       setLoading((prev) => ({ ...prev, users: false }));

//       // 🛒 Récupérer produits
//       const productsResponse = await axios.get(`${API_URL}/products`);
//       setProducts(productsResponse.data || []);
//       setLoading((prev) => ({ ...prev, products: false }));
//     } catch (error) {
//       console.error("Erreur lors du chargement des données:", error);
//       setLoading({ stats: false, users: false, products: false });
//     }
//   };

//   const startDelete = (type, id) => {
//     setDeletingItem({ type, id });
//   };

//   const cancelDelete = () => {
//     setDeletingItem({ type: null, id: null });
//   };

//   const confirmDelete = async () => {
//     const { type, id } = deletingItem;
//     try {
//       if (type === "user") {
//         await axios.delete(`${API_URL}/user/${id}`);
//         setUsers(users.filter((u) => u._id !== id));
//       } else if (type === "product") {
//         await axios.delete(`${API_URL}/product/${id}`);
//         setProducts(products.filter((p) => p._id !== id));
//       }
//     } catch (error) {
//       console.error("Erreur lors de la suppression:", error);
//     } finally {
//       setDeletingItem({ type: null, id: null });
//     }
//   };

//   const getRoleColor = (role) => {
//     switch (role) {
//       case "admin":
//         return "bg-purple-100 text-purple-800 border border-purple-200";
//       case "producteur":
//         return "bg-blue-100 text-blue-800 border border-blue-200";
//       default:
//         return "bg-green-100 text-green-800 border border-green-200";
//     }
//   };

//   // Sécurisation des données pour les graphiques
//   const safeUsersByRole = stats.usersByRole || { client: 0, producteur: 0, admin: 0 };
//   const safeProductsByCategory = stats.productsByCategory || {};
//   const safeOrdersByMonth = stats.ordersByMonth || Array(12).fill(0);

//   // Configuration des graphiques
//   const chartOptions = {
//     responsive: true,
//     maintainAspectRatio: false,
//     plugins: {
//       legend: { 
//         position: "top",
//         labels: {
//           usePointStyle: true,
//           padding: 20,
//           font: {
//             size: 12
//           }
//         }
//       },
//       title: { 
//         display: true, 
//         text: "",
//         font: {
//           size: 16,
//           weight: 'bold'
//         },
//         padding: {
//           top: 10,
//           bottom: 20
//         }
//       },
//     },
//     scales: {
//       y: {
//         beginAtZero: true,
//         grid: {
//           drawBorder: false,
//         }
//       },
//       x: {
//         grid: {
//           display: false
//         }
//       }
//     }
//   };

//   const usersByRoleData = {
//     labels: ["Clients", "Producteurs", "Administrateurs"],
//     datasets: [
//       {
//         label: "Nombre d'utilisateurs",
//         data: [safeUsersByRole.client, safeUsersByRole.producteur, safeUsersByRole.admin],
//         backgroundColor: [
//           "rgba(74, 222, 128, 0.8)",
//           "rgba(96, 165, 250, 0.8)",
//           "rgba(168, 85, 247, 0.8)",
//         ],
//         borderColor: [
//           "rgba(74, 222, 128, 1)",
//           "rgba(96, 165, 250, 1)",
//           "rgba(168, 85, 247, 1)",
//         ],
//         borderWidth: 1,
//         borderRadius: 6,
//         barPercentage: 0.6,
//       },
//     ],
//   };

//   const productsByCategoryData = {
//     labels: Object.keys(safeProductsByCategory),
//     datasets: [
//       {
//         label: "Nombre de produits",
//         data: Object.values(safeProductsByCategory),
//         backgroundColor: [
//           "rgba(248, 113, 113, 0.8)",
//           "rgba(251, 146, 60, 0.8)",
//           "rgba(250, 204, 21, 0.8)",
//           "rgba(74, 222, 128, 0.8)",
//           "rgba(45, 212, 191, 0.8)",
//           "rgba(96, 165, 250, 0.8)",
//           "rgba(139, 92, 246, 0.8)",
//           "rgba(232, 121, 249, 0.8)",
//         ],
//         borderColor: [
//           "rgba(248, 113, 113, 1)",
//           "rgba(251, 146, 60, 1)",
//           "rgba(250, 204, 21, 1)",
//           "rgba(74, 222, 128, 1)",
//           "rgba(45, 212, 191, 1)",
//           "rgba(96, 165, 250, 1)",
//           "rgba(139, 92, 246, 1)",
//           "rgba(232, 121, 249, 1)",
//         ],
//         borderWidth: 1,
//         hoverOffset: 12,
//       },
//     ],
//   };

//   const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
//   const ordersByMonthData = {
//     labels: months,
//     datasets: [
//       {
//         label: "Nombre de commandes",
//         data: safeOrdersByMonth,
//         borderColor: "rgba(74, 222, 128, 1)",
//         backgroundColor: "rgba(74, 222, 128, 0.1)",
//         tension: 0.4,
//         fill: true,
//         pointBackgroundColor: "rgba(74, 222, 128, 1)",
//         pointBorderColor: "#fff",
//         pointBorderWidth: 2,
//         pointRadius: 5,
//         pointHoverRadius: 7,
//       },
//     ],
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
//         {/* Navigation fixe en haut */}
//         <div className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center py-4">
//               <div>
//                 <h1 className="text-xl md:text-2xl font-bold text-green-800">
//                   Tableau de bord Administrateur
//                 </h1>
//                 <p className="text-xs md:text-sm text-gray-600 hidden md:block">
//                   Gestion complète de la plateforme Wondima
//                 </p>
//               </div>

//               <nav className="flex space-x-1">
//                 <button
//                   onClick={() => setActiveTab("stats")}
//                   className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
//                     activeTab === "stats"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   <span className="mr-2">📊</span> Stats
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("users")}
//                   className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
//                     activeTab === "users"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   <span className="mr-2">👥</span> Utilisateurs
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
//                     activeTab === "products"
//                       ? "bg-green-600 text-white shadow-md"
//                       : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                   }`}
//                 >
//                   <span className="mr-2">🛒</span> Produits
//                 </button>
//               </nav>
//             </div>
//           </div>
//         </div>

//         {/* Contenu principal avec padding pour compenser la navigation fixe */}
//         <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
//           <div className="max-w-7xl mx-auto">
//             {/* Contenu des onglets */}
//             <div className="bg-white rounded-2xl shadow-lg p-6">
//               {activeTab === "stats" && (
//                 <div>
//                   <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//                     Statistiques de la plateforme
//                   </h2>
//                   {loading.stats ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                         <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 shadow-sm">
//                           <div className="flex items-center">
//                             <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mr-4">
//                               <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
//                               </svg>
//                             </div>
//                             <div>
//                               <h4 className="text-sm font-medium text-gray-600">Utilisateurs</h4>
//                               <p className="text-2xl font-bold text-green-600">{stats.users}</p>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 shadow-sm">
//                           <div className="flex items-center">
//                             <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
//                               <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
//                               </svg>
//                             </div>
//                             <div>
//                               <h4 className="text-sm font-medium text-gray-600">Produits</h4>
//                               <p className="text-2xl font-bold text-blue-600">{stats.products}</p>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 shadow-sm">
//                           <div className="flex items-center">
//                             <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mr-4">
//                               <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                               </svg>
//                             </div>
//                             <div>
//                               <h4 className="text-sm font-medium text-gray-600">Commandes</h4>
//                               <p className="text-2xl font-bold text-purple-600">{stats.orders}</p>
//                             </div>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Section des graphiques */}
//                       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//                         {/* Graphique à barres - Utilisateurs par rôle */}
//                         <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
//                           <h3 className="text-lg font-semibold text-gray-800 mb-4">Utilisateurs par rôle</h3>
//                           <div className="h-80">
//                             <Bar 
//                               options={{
//                                 ...chartOptions,
//                                 plugins: {
//                                   ...chartOptions.plugins,
//                                   title: {
//                                     ...chartOptions.plugins.title,
//                                     text: ""
//                                   }
//                                 }
//                               }} 
//                               data={usersByRoleData} 
//                             />
//                           </div>
//                         </div>

//                         {/* Graphique en anneau - Produits par catégorie */}
//                         <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
//                           <h3 className="text-lg font-semibold text-gray-800 mb-4">Produits par catégorie</h3>
//                           <div className="h-80">
//                             <Doughnut 
//                               options={{
//                                 ...chartOptions,
//                                 plugins: {
//                                   ...chartOptions.plugins,
//                                   title: {
//                                     ...chartOptions.plugins.title,
//                                     text: ""
//                                   }
//                                 }
//                               }} 
//                               data={productsByCategoryData} 
//                             />
//                           </div>
//                         </div>
//                       </div>

//                       {/* Graphique linéaire - Commandes par mois */}
//                       <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
//                         <h3 className="text-lg font-semibold text-gray-800 mb-4">Évolution des commandes</h3>
//                         <div className="h-80">
//                           <Line 
//                             options={{
//                               ...chartOptions,
//                               plugins: {
//                                 ...chartOptions.plugins,
//                                 title: {
//                                   ...chartOptions.plugins.title,
//                                   text: ""
//                                 }
//                               }
//                             }} 
//                             data={ordersByMonthData} 
//                           />
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </div>
//               )}

//               {activeTab === "users" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">
//                       Gestion des utilisateurs
//                     </h2>
//                     <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full">
//                       {users.length} utilisateur(s)
//                     </span>
//                   </div>
//                   {loading.users ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
//                       <table className="min-w-full divide-y divide-gray-200">
//                         <thead className="bg-gray-50">
//                           <tr>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Utilisateur
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Rôle
//                             </th>
//                             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Email
//                             </th>
//                             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                               Actions
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody className="bg-white divide-y divide-gray-200">
//                           {users.map((u) => (
//                             <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <div className="flex items-center">
//                                   <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
//                                     <span className="font-medium text-green-800">
//                                       {u.pseudo?.charAt(0).toUpperCase()}
//                                     </span>
//                                   </div>
//                                   <div className="ml-4">
//                                     <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
//                                   </div>
//                                 </div>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap">
//                                 <span className={`px-3 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
//                                   {u.role}
//                                 </span>
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                                 {u.email}
//                               </td>
//                               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                                 {deletingItem.type === "user" && deletingItem.id === u._id ? (
//                                   <div className="flex items-center justify-end space-x-2">
//                                     <span className="text-xs text-red-600 mr-2">Confirmer?</span>
//                                     <button
//                                       onClick={confirmDelete}
//                                       className="text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors"
//                                     >
//                                       Oui
//                                     </button>
//                                     <button
//                                       onClick={cancelDelete}
//                                       className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-xs transition-colors"
//                                     >
//                                       Non
//                                     </button>
//                                   </div>
//                                 ) : (
//                                   <button
//                                     onClick={() => startDelete("user", u._id)}
//                                     className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50 border border-red-100"
//                                   >
//                                     Supprimer
//                                   </button>
//                                 )}
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {activeTab === "products" && (
//                 <div>
//                   <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-semibold text-gray-800">
//                       Gestion des produits
//                     </h2>
//                     <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full">
//                       {products.length} produit(s)
//                     </span>
//                   </div>
//                   {loading.products ? (
//                     <div className="flex justify-center py-12">
//                       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                     </div>
//                   ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                       {products.map((p) => (
//                         <div key={p._id} className="bg-white rounded-2xl p-5 border border-gray-200 hover:shadow-md transition-shadow duration-200">
//                           <div className="flex justify-between items-start mb-3">
//                             <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
//                             <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
//                           </div>
//                           {p.description && (
//                             <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
//                           )}
//                           <div className="flex justify-between items-center">
//                             <span className="text-xs text-gray-500 bg-gray-100 py-1 px-2 rounded">
//                               Catégorie: {p.category || "Non spécifiée"}
//                             </span>
//                             <div>
//                               {deletingItem.type === "product" && deletingItem.id === p._id ? (
//                                 <div className="flex items-center space-x-2">
//                                   <span className="text-xs text-red-600 mr-1">Confirmer?</span>
//                                   <button
//                                     onClick={confirmDelete}
//                                     className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs transition-colors"
//                                   >
//                                     Oui
//                                   </button>
//                                   <button
//                                     onClick={cancelDelete}
//                                     className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs transition-colors"
//                                   >
//                                     Non
//                                   </button>
//                               </div>
//                               ) : (
//                                 <button
//                                   onClick={() => startDelete("product", p._id)}
//                                   className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded text-sm hover:bg-red-50 border border-red-100"
//                                 >
//                                   Supprimer
//                                 </button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// } 

// export default AdminDashboard;

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
   Filler // ← C’est lui qu’il te manque

} from "chart.js";
import { Bar, Doughnut, Line, Pie } from "react-chartjs-2";

// Enregistrer les composants de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Filler // ← Et ici aussi
  ,
  Legend,
  
);

const API_URL = "http://localhost:5000/api/admin";

function AdminDashboard() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    revenue: 0,
    usersByRole: { client: 0, producteur: 0, admin: 0 },
    productsByCategory: {},
    ordersByMonth: Array(12).fill(0),
    revenueByMonth: Array(12).fill(0),
  });
  const [activeTab, setActiveTab] = useState("stats");
  const [loading, setLoading] = useState({
    stats: true,
    users: true,
    products: true,
    orders: true,
  });
  const [deletingItem, setDeletingItem] = useState({ type: null, id: null });

  useEffect(() => {
    if (user?.role === "admin") {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading({ stats: true, users: true, products: true, orders: true });

      // 📊 Récupérer stats
      const statsResponse = await axios.get(`${API_URL}/stats`);
      const statsData = statsResponse.data || {};
      setStats({
        users: statsData.users || 0,
        products: statsData.products || 0,
        orders: statsData.orders || 0,
        revenue: statsData.revenue || 0,
        usersByRole: statsData.usersByRole || { client: 0, producteur: 0, admin: 0 },
        productsByCategory: statsData.productsByCategory || {},
        ordersByMonth: statsData.ordersByMonth || Array(12).fill(0),
        revenueByMonth: statsData.revenueByMonth || Array(12).fill(0),
      });
      setLoading((prev) => ({ ...prev, stats: false }));

      // 👥 Récupérer utilisateurs
      const usersResponse = await axios.get(`${API_URL}/users`);
      setUsers(usersResponse.data || []);
      setLoading((prev) => ({ ...prev, users: false }));

      // 🛒 Récupérer produits
      const productsResponse = await axios.get(`${API_URL}/products`);
      setProducts(productsResponse.data || []);
      setLoading((prev) => ({ ...prev, products: false }));

      // 📦 Récupérer commandes
      const ordersResponse = await axios.get(`${API_URL}/orders`);
      setOrders(ordersResponse.data || []);
      setLoading((prev) => ({ ...prev, orders: false }));
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error);
      setLoading({ stats: false, users: false, products: false, orders: false });
    }
  };

  const startDelete = (type, id) => {
    setDeletingItem({ type, id });
  };

  const cancelDelete = () => {
    setDeletingItem({ type: null, id: null });
  };

  const confirmDelete = async () => {
    const { type, id } = deletingItem;
    try {
      if (type === "user") {
        await axios.delete(`${API_URL}/users/${id}`);
        setUsers(users.filter((u) => u._id !== id));
      } else if (type === "product") {
        await axios.delete(`${API_URL}/products/${id}`);
        setProducts(products.filter((p) => p._id !== id));
      } else if (type === "order") {
        await axios.delete(`${API_URL}/orders/${id}`);
        setOrders(orders.filter((o) => o._id !== id));
      }
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
    } finally {
      setDeletingItem({ type: null, id: null });
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-800 border border-purple-200";
      case "producteur":
        return "bg-blue-100 text-blue-800 border border-blue-200";
      default:
        return "bg-green-100 text-green-800 border border-green-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "livré":
        return "bg-green-100 text-green-800 border border-green-200";
      case "en cours":
        return "bg-yellow-100 text-yellow-800 border border-yellow-200";
      case "annulé":
        return "bg-red-100 text-red-800 border border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200";
    }
  };

  // Sécurisation des données pour les graphiques
  const safeUsersByRole = stats.usersByRole || { client: 0, producteur: 0, admin: 0 };
  const safeProductsByCategory = stats.productsByCategory || {};
  const safeOrdersByMonth = stats.ordersByMonth || Array(12).fill(0);
  const safeRevenueByMonth = stats.revenueByMonth || Array(12).fill(0);

  // Configuration des graphiques
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: "top",
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12
          }
        }
      },
      title: { 
        display: true, 
        text: "",
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          drawBorder: false,
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  // Données pour le diagramme circulaire des utilisateurs par rôle
  const usersByRolePieData = {
    labels: ["Clients", "Producteurs", "Administrateurs"],
    datasets: [
      {
        label: "Nombre d'utilisateurs",

        data: [safeUsersByRole.client, safeUsersByRole.producteur, safeUsersByRole.admin],
        backgroundColor: [
          "rgba(74, 222, 128, 0.8)",
          "rgba(96, 165, 250, 0.8)",
          "rgba(168, 85, 247, 0.8)",
        ],
        borderColor: [
          "rgba(74, 222, 128, 1)",
          "rgba(96, 165, 250, 1)",
          "rgba(168, 85, 247, 1)",
        ],
        borderWidth: 1,
        hoverOffset: 12,
      },
    ],
  };

  // Données pour le diagramme en barres des revenus par mois
  const revenueByMonthData = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
    datasets: [
      {
        label: "Revenus (GNF)",
        data: safeRevenueByMonth,
        backgroundColor: "rgba(54, 162, 235, 0.5)",
        //  fill: true, // ← Nécessite le plugin Filler

        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
        borderRadius: 6,
        barPercentage: 0.6,
      },
    ],
  };

  const productsByCategoryData = {
    labels: Object.keys(safeProductsByCategory),
    datasets: [
      {
        label: "Nombre de produits",
        data: Object.values(safeProductsByCategory),
         fill: true, // ← Nécessite le plugin Filler
 
        backgroundColor: [
          "rgba(248, 113, 113, 0.8)",
          "rgba(251, 146, 60, 0.8)",
          "rgba(250, 204, 21, 0.8)",
          "rgba(74, 222, 128, 0.8)",
          "rgba(45, 212, 191, 0.8)",
          "rgba(96, 165, 250, 0.8)",
          "rgba(139, 92, 246, 0.8)",
          "rgba(232, 121, 249, 0.8)",
        ],
        borderColor: [
          "rgba(248, 113, 113, 1)",
          "rgba(251, 146, 60, 1)",
          "rgba(250, 204, 21, 1)",
          "rgba(74, 222, 128, 1)",
          "rgba(45, 212, 191, 1)",
          "rgba(96, 165, 250, 1)",
          "rgba(139, 92, 246, 1)",
          "rgba(232, 121, 249, 1)",
        ],
        borderWidth: 1,
        borderRadius: 6,
        barPercentage: 0.7,
      },
    ],
  };

  const ordersByMonthData = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"],
    datasets: [
      {
        label: "Nombre de commandes",
        data: safeOrdersByMonth,
        borderColor: "rgba(74, 222, 128, 1)",
        backgroundColor: "rgba(74, 222, 128, 0.1)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "rgba(74, 222, 128, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
        {/* Navigation fixe en haut */}
        <div className="sticky top-0 z-40 bg-white shadow-md border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-green-800">
                  Tableau de bord Administrateur
                </h1>
                <p className="text-xs md:text-sm text-gray-600 hidden md:block">
                  Gestion complète de la plateforme Demal
                </p>
              </div>

              <nav className="flex space-x-1">
                <button
                  onClick={() => setActiveTab("stats")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
                    activeTab === "stats"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  <span className="mr-2">📊</span> Statistisques
                </button>
                <button
                  onClick={() => setActiveTab("users")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
                    activeTab === "users"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  <span className="mr-2">👥</span> Utilisateurs
                </button>
                <button
                  onClick={() => setActiveTab("products")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
                    activeTab === "products"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  <span className="mr-2">🛒</span> Produits
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-sm flex items-center ${
                    activeTab === "orders"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  <span className="mr-2">📦</span> Commandes
                </button>
              </nav>
            </div>
          </div>
        </div>

        {/* Contenu principal avec padding pour compenser la navigation fixe */}
        <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Contenu des onglets */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {activeTab === "stats" && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                    Statistiques de la plateforme
                  </h2>
                  {loading.stats ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200 shadow-sm">
                          <div className="flex items-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mr-4">
                              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
                              </svg>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-600">Utilisateurs</h4>
                              <p className="text-2xl font-bold text-green-600">{stats.users}</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-2xl border border-blue-200 shadow-sm">
                          <div className="flex items-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                              </svg>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-600">Produits</h4>
                              <p className="text-2xl font-bold text-blue-600">{stats.products}</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-pink-100 p-6 rounded-2xl border border-purple-200 shadow-sm">
                          <div className="flex items-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mr-4">
                              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                              </svg>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-600">Commandes</h4>
                              <p className="text-2xl font-bold text-purple-600">{stats.orders}</p>
                            </div>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-yellow-50 to-orange-100 p-6 rounded-2xl border border-yellow-200 shadow-sm">
                          <div className="flex items-center">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-lg mr-4">
                              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                              </svg>
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-600">Revenus Totaux</h4>
                              <p className="text-2xl font-bold text-yellow-600">{stats.revenue.toLocaleString()} GNF</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Section des graphiques */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        {/* Diagramme circulaire - Utilisateurs par rôle */}
                        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                          <h3 className="text-lg font-semibold text-gray-800 mb-4">Utilisateurs par rôle</h3>
                          <div className="h-80">
                            <Pie 
                              options={{
                                ...chartOptions,
                                plugins: {
                                  ...chartOptions.plugins,
                                  title: {
                                    ...chartOptions.plugins.title,
                                    text: ""
                                  }
                                }
                              }} 
                              data={usersByRolePieData} 
                            />
                          </div>
                        </div>

                        {/* Diagramme en barres - Revenus par mois */}
                        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                          <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenus par mois</h3>
                          <div className="h-80">
                            <Bar 
                              options={{
                                ...chartOptions,
                                plugins: {
                                  ...chartOptions.plugins,
                                  title: {
                                    ...chartOptions.plugins.title,
                                    text: ""
                                  }
                                }
                              }} 
                              data={revenueByMonthData} 
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        {/* Diagramme en barres - Produits par catégorie */}
                        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                          <h3 className="text-lg font-semibold text-gray-800 mb-4">Produits par catégorie</h3>
                          <div className="h-80">
                            <Bar 
                              options={{
                                ...chartOptions,
                                plugins: {
                                  ...chartOptions.plugins,
                                  title: {
                                    ...chartOptions.plugins.title,
                                    text: ""
                                  }
                                }
                              }} 
                              data={productsByCategoryData} 
                            />
                          </div>
                        </div>

                        {/* Graphique linéaire - Commandes par mois */}
                        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
                          <h3 className="text-lg font-semibold text-gray-800 mb-4">Évolution des commandes</h3>
                          <div className="h-80">
                            <Line 
                              options={{
                                ...chartOptions,
                                plugins: {
                                  ...chartOptions.plugins,
                                  title: {
                                    ...chartOptions.plugins.title,
                                    text: ""
                                  }
                                }
                              }} 
                              data={ordersByMonthData} 
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {activeTab === "users" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Gestion des utilisateurs
                    </h2>
                    <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full">
                      {users.length} utilisateur(s)
                    </span>
                  </div>
                  {loading.users ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
                    </div>
                  ) : (
                    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Utilisateur
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Rôle
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Email
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {users.map((u) => (
                            <tr key={u._id} className="hover:bg-gray-50 transition-colors duration-150">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                                    <span className="font-medium text-green-800">
                                      {u.pseudo?.charAt(0).toUpperCase()}
                                    </span>
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{u.pseudo}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${getRoleColor(u.role)}`}>
                                  {u.role}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {u.email}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                {deletingItem.type === "user" && deletingItem.id === u._id ? (
                                  <div className="flex items-center justify-end space-x-2">
                                    <span className="text-xs text-red-600 mr-2">Confirmer?</span>
                                    <button
                                      onClick={confirmDelete}
                                      className="text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors"
                                    >
                                      Oui
                                    </button>
                                    <button
                                      onClick={cancelDelete}
                                      className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-xs transition-colors"
                                    >
                                      Non
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => startDelete("user", u._id)}
                                    className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50 border border-red-100"
                                  >
                                    Supprimer
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "products" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Gestion des produits
                    </h2>
                    <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full">
                      {products.length} produit(s)
                    </span>
                  </div>
                  {loading.products ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {products.map((p) => (
                        <div key={p._id} className="bg-white rounded-2xl p-5 border border-gray-200 hover:shadow-md transition-shadow duration-200">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="font-semibold text-gray-800 truncate">{p.name}</h3>
                            <span className="text-lg font-bold text-green-600">{p.price} GNF</span>
                          </div>
                          {p.description && (
                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{p.description}</p>
                          )}
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-500 bg-gray-100 py-1 px-2 rounded">
                              Catégorie: {p.category || "Non spécifiée"}
                            </span>
                            <div>
                              {deletingItem.type === "product" && deletingItem.id === p._id ? (
                                <div className="flex items-center space-x-2">
                                  <span className="text-xs text-red-600 mr-1">Confirmer?</span>
                                  <button
                                    onClick={confirmDelete}
                                    className="text-white bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs transition-colors"
                                  >
                                    Oui
                                  </button>
                                  <button
                                    onClick={cancelDelete}
                                    className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded text-xs transition-colors"
                                  >
                                    Non
                                  </button>
                              </div>
                              ) : (
                                <button
                                  onClick={() => startDelete("product", p._id)}
                                  className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded text-sm hover:bg-red-50 border border-red-100"
                                >
                                  Supprimer
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "orders" && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">
                      Gestion des commandes
                    </h2>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm text-gray-500 bg-gray-100 py-1 px-3 rounded-full">
                        {orders.length} commande(s)
                      </span>
                      <span className="text-sm text-green-700 bg-green-100 py-1 px-3 rounded-full font-medium">
                        Revenus totaux: {stats.revenue.toLocaleString()} GNF
                      </span>
                    </div>
                  </div>
                  {loading.orders ? (
                    <div className="flex justify-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
                    </div>
                  ) : (
                    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-2xl">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Commande
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Client
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Produits
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Statut
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Total
                            </th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {orders.map((order) => (
                            <tr key={order._id} className="hover:bg-gray-50 transition-colors duration-150">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">#{order._id.slice(-6)}</div>
                                <div className="text-xs text-gray-500">
                                  {new Date(order.createdAt).toLocaleDateString()}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">{order.client?.pseudo  || "N/A"}</div>
                                <div className="text-xs text-gray-500">{order.client?.email || "N/A"}</div>
                              </td>
                              <td className="px-6 py-4">
                                <div className="text-sm text-gray-900">
                                  {order.products?.length || 0} produit(s)
                                </div>
                                <div className="text-xs text-gray-500 max-w-xs truncate">
                                  {order.products?.map(p => p.product?.name).join(", ") || "N/A"}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                                  {order.status || "inconnu"}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                                {order.total?.toLocaleString() || "0"} GNF
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                {deletingItem.type === "order" && deletingItem.id === order._id ? (
                                  <div className="flex items-center justify-end space-x-2">
                                    <span className="text-xs text-red-600 mr-2">Confirmer?</span>
                                    <button
                                      onClick={confirmDelete}
                                      className="text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors"
                                    >
                                      Oui
                                    </button>
                                    <button
                                      onClick={cancelDelete}
                                      className="text-gray-700 bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded text-xs transition-colors"
                                    >
                                      Non
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => startDelete("order", order._id)}
                                    className="text-red-600 hover:text-red-900 transition-colors duration-200 px-3 py-1 rounded-lg hover:bg-red-50 border border-red-100"
                                  >
                                    Supprimer
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default AdminDashboard;