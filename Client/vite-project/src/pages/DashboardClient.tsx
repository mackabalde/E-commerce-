// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import { Link } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// const ORDERS_URL = `${API_BASE}/api/commandes/clientOrders`;
// const CART_URL = `${API_BASE}/api/cart`;

// export default function DashboardClient() {
//   const { user } = useAuth();
//   const [orders, setOrders] = useState([]);
//   const [meta, setMeta] = useState({ currentPage: 1, totalPages: 1, totalOrders: 0 });
//   const [loadingOrders, setLoadingOrders] = useState(true);

//   const [cart, setCart] = useState(null);
//   const [loadingCart, setLoadingCart] = useState(true);

//   const fetchOrders = async (page = 1) => {
//     try {
//       setLoadingOrders(true);
//       const { data } = await axios.get(`${ORDERS_URL}?page=${page}&limit=5`);
//       setOrders(data.orders || []);
//       setMeta({ currentPage: data.currentPage, totalPages: data.totalPages, totalOrders: data.totalOrders });
//     } catch (e) {
//       console.error("Erreur récupération commandes client:", e);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   const fetchCart = async () => {
//     try {
//       setLoadingCart(true);
//       const { data } = await axios.get(CART_URL);
//       setCart(data || { items: [] });
//     } catch (e) {
//       console.error("Erreur récupération panier:", e);
//     } finally {
//       setLoadingCart(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders(1);
//     fetchCart();
//   }, []);

//   return (
//     <MainLayout>
//       <div className="p-6 max-w-6xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6">Tableau de bord Client</h1>

//       {/* PANIER */}
//       <section className="mb-10 bg-white rounded-2xl shadow p-4">
//         <h2 className="text-xl font-semibold mb-4">Mon panier</h2>
//         {loadingCart ? (
//           <p>Chargement du panier...</p>
//         ) : !cart || cart.items?.length === 0 ? (
//           <p>Votre panier est vide.</p>
//         ) : (
//           <div className="space-y-3">
//             {cart.items.map((it) => (
//               <div key={it.productId?._id || it.productId} className="flex justify-between items-center border rounded-xl p-3">
//                 <div>
//                   <p className="font-medium">{it.productId?.name || "Produit"}</p>
//                   <p className="text-sm text-gray-600">Quantité : {it.quantity}</p>
//                 </div>
//                 <Link
//                   to={`/products/${it.productId?._id || it.productId}`}
//                   className="text-green-600 hover:underline"
//                 >
//                   Voir
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}

//         <div className="mt-4">
//           <Link
//             to="/checkout"
//             className="inline-block bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700"
//           >
//             Passer au paiement
//           </Link>
//         </div>
//       </section>

//       {/* COMMANDES */}
//       <section className="bg-white rounded-2xl shadow p-4">
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-xl font-semibold">Mes commandes</h2>
//           <span className="text-sm text-gray-600">Total : {meta.totalOrders}</span>
//         </div>

//         {loadingOrders ? (
//           <p>Chargement des commandes...</p>
//         ) : orders.length === 0 ? (
//           <p>Aucune commande trouvée.</p>
//         ) : (
//           <div className="space-y-4">
//             {orders.map((order) => (
//               <div key={order._id} className="border rounded-xl p-4">
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <div>
//                     <p className="font-semibold">Commande #{order._id}</p>
//                     <p className="text-sm text-gray-600">
//                       {new Date(order.createdAt).toLocaleString()}
//                     </p>
//                   </div>
//                   <span className="inline-block text-sm px-3 py-1 rounded-full bg-gray-100">
//                     Statut : {order.status}
//                   </span>
//                   <span className="font-semibold">{order.totalAmount} GNF</span>
//                 </div>

//                 <ul className="mt-3 text-sm text-gray-700 list-disc pl-6">
//                   {order.products.map((p, i) => (
//                     <li key={i}>
//                       {p.product?.name || "Produit"} × {p.quantity}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             ))}

//             {/* Pagination */}
//             <div className="flex items-center justify-center gap-2">
//               <button
//                 disabled={meta.currentPage <= 1}
//                 onClick={() => fetchOrders(meta.currentPage - 1)}
//                 className="px-3 py-1 rounded border disabled:opacity-50"
//               >
//                 Précédent
//               </button>
//               <span className="text-sm">
//                 Page {meta.currentPage} / {meta.totalPages}
//               </span>
//               <button
//                 disabled={meta.currentPage >= meta.totalPages}
//                 onClick={() => fetchOrders(meta.currentPage + 1)}
//                 className="px-3 py-1 rounded border disabled:opacity-50"
//               >
//                 Suivant
//               </button>
//             </div>
//           </div>
//         )}
//       </section>
//     </div>
//     </MainLayout>
//   );
// }

// amelioration du design

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import { Link } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// const ORDERS_URL = `${API_BASE}/api/commandes/clientOrders`;
// const CART_URL = `${API_BASE}/api/cart`;

// export default function DashboardClient() {
//   const { user } = useAuth();
//   const [orders, setOrders] = useState([]);
//   const [meta, setMeta] = useState({ currentPage: 1, totalPages: 1, totalOrders: 0 });
//   const [loadingOrders, setLoadingOrders] = useState(true);
//   const [cart, setCart] = useState(null);
//   const [loadingCart, setLoadingCart] = useState(true);

//   const fetchOrders = async (page = 1) => {
//     try {
//       setLoadingOrders(true);
//       const { data } = await axios.get(`${ORDERS_URL}?page=${page}&limit=5`);
//       setOrders(data.orders || []);
//       setMeta({ currentPage: data.currentPage, totalPages: data.totalPages, totalOrders: data.totalOrders });
//     } catch (e) {
//       console.error("Erreur récupération commandes client:", e);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   const fetchCart = async () => {
//     try {
//       setLoadingCart(true);
//       const { data } = await axios.get(CART_URL);
//       setCart(data || { items: [] });
//     } catch (e) {
//       console.error("Erreur récupération panier:", e);
//     } finally {
//       setLoadingCart(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders(1);
//     fetchCart();
//   }, []);

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case "livré": return "bg-green-100 text-green-800";
//       case "en cours": return "bg-blue-100 text-blue-800";
//       case "en attente": return "bg-yellow-100 text-yellow-800";
//       case "annulé": return "bg-red-100 text-red-800";
//       default: return "bg-gray-100 text-gray-800";
//     }
//   };

//   const formatPrice = (price) => {
//     return new Intl.NumberFormat('fr-FR').format(price) + " GNF";
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-6xl mx-auto">
//           {/* En-tête */}
//           <div className="mb-8">
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//               Mon Espace Client
//             </h1>
//             <p className="text-gray-600">
//               Bienvenue {user?.pseudo}, gérez vos commandes et votre panier
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* PANIER */}
//             <section className="bg-white rounded-2xl shadow-lg p-6">
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-xl font-semibold text-gray-800 flex items-center">
//                   <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
//                   </svg>
//                   Mon Panier
//                 </h2>
//                 {cart?.items?.length > 0 && (
//                   <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
//                     {cart.items.length} article(s)
//                   </span>
//                 )}
//               </div>

//               {loadingCart ? (
//                 <div className="flex justify-center py-8">
//                   <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-600"></div>
//                 </div>
//               ) : !cart || cart.items?.length === 0 ? (
//                 <div className="text-center py-8">
//                   <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
//                   </svg>
//                   <p className="text-gray-500 mb-4">Votre panier est vide</p>
//                   <Link
//                     to="/products"
//                     className="inline-block bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors duration-200"
//                   >
//                     Découvrir les produits
//                   </Link>
//                 </div>
//               ) : (
//                 <>
//                   <div className="space-y-4 mb-6">
//                     {cart.items.map((it) => (
//                       <div key={it.productId?._id || it.productId} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
//                         <div className="flex items-center space-x-4">
//                           <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
//                             <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
//                             </svg>
//                           </div>
//                           <div>
//                             <p className="font-medium text-gray-800">{it.productId?.name || "Produit"}</p>
//                             <p className="text-sm text-gray-600">Quantité: {it.quantity}</p>
//                             {it.productId?.price && (
//                               <p className="text-sm text-green-600 font-semibold">
//                                 {formatPrice(it.productId.price * it.quantity)}
//                               </p>
//                             )}
//                           </div>
//                         </div>
//                         <Link
//                           to={`/products/${it.productId?._id || it.productId}`}
//                           className="text-green-600 hover:text-green-800 transition-colors duration-200"
//                         >
//                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
//                           </svg>
//                         </Link>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="flex justify-between items-center pt-4 border-t border-gray-200">
//                     <span className="text-lg font-semibold text-gray-800">
//                       Total: {formatPrice(cart.items.reduce((total, item) => total + (item.productId?.price || 0) * item.quantity, 0))}
//                     </span>
//                     <Link
//                       to="/checkout"
//                       className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200 transform hover:scale-105"
//                     >
//                       Passer au paiement
//                     </Link>
//                   </div>
//                 </>
//               )}
//             </section>

//             {/* COMMANDES */}
//             <section className="bg-white rounded-2xl shadow-lg p-6">
//               <div className="flex items-center justify-between mb-6">
//                 <h2 className="text-xl font-semibold text-gray-800 flex items-center">
//                   <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                   </svg>
//                   Mes Commandes
//                 </h2>
//                 <span className="text-sm text-gray-600">{meta.totalOrders} commande(s)</span>
//               </div>

//               {loadingOrders ? (
//                 <div className="flex justify-center py-8">
//                   <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-green-600"></div>
//                 </div>
//               ) : orders.length === 0 ? (
//                 <div className="text-center py-8">
//                   <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
//                   </svg>
//                   <p className="text-gray-500">Aucune commande trouvée</p>
//                 </div>
//               ) : (
//                 <>
//                   <div className="space-y-4 mb-6">
//                     {orders.map((order) => (
//                       <div key={order._id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
//                         <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
//                           <div>
//                             <p className="font-semibold text-gray-800">Commande #{order._id.slice(-8)}</p>
//                             <p className="text-sm text-gray-600">
//                               {new Date(order.createdAt).toLocaleDateString('fr-FR', {
//                                 year: 'numeric',
//                                 month: 'long',
//                                 day: 'numeric',
//                                 hour: '2-digit',
//                                 minute: '2-digit'
//                               })}
//                             </p>
//                           </div>
//                           <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
//                             {order.status}
//                           </span>
//                         </div>

//                         <div className="flex justify-between items-center mb-3">
//                           <span className="text-sm text-gray-600">
//                             {order.products.length} produit(s)
//                           </span>
//                           <span className="font-semibold text-green-600">
//                             {formatPrice(order.totalAmount)}
//                           </span>
//                         </div>

//                         <ul className="text-sm text-gray-700 space-y-1">
//                           {order.products.slice(0, 2).map((p, i) => (
//                             <li key={i} className="truncate">
//                               {p.product?.name || "Produit"} × {p.quantity}
//                             </li>
//                           ))}
//                           {order.products.length > 2 && (
//                             <li className="text-green-600 font-medium">
//                               +{order.products.length - 2} autre(s) produit(s)
//                             </li>
//                           )}
//                         </ul>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Pagination */}
//                   {meta.totalPages > 1 && (
//                     <div className="flex items-center justify-center gap-3 pt-4 border-t border-gray-200">
//                       <button
//                         disabled={meta.currentPage <= 1}
//                         onClick={() => fetchOrders(meta.currentPage - 1)}
//                         className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//                       >
//                         <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
//                         </svg>
//                         Précédent
//                       </button>
//                       <span className="text-sm text-gray-600">
//                         Page {meta.currentPage} sur {meta.totalPages}
//                       </span>
//                       <button
//                         disabled={meta.currentPage >= meta.totalPages}
//                         onClick={() => fetchOrders(meta.currentPage + 1)}
//                         className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//                       >
//                         Suivant
//                         <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
//                         </svg>
//                       </button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </section>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast, { Toaster } from "react-hot-toast";

// // Types
//  type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
//   producer?: {
//     pseudo: string;
//     email: string;
//   };
// };

//  type CartItem = {
//   productId: Product;
//   quantity: number;
// };

//  type Cart = {
//   _id: string;
//   items: CartItem[];
// };

//  type OrderItem = {
//   product: Product;
//   quantity: number;
// };

//  type Order = {
//   _id: string;
//   products: OrderItem[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
//   client?: { pseudo: string; email: string };
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [activeTab, setActiveTab] = useState("products");

//   // Filtres produits
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("");
//   const [minPrice, setMinPrice] = useState<number | null>(null);
//   const [maxPrice, setMaxPrice] = useState<number | null>(null);
//   const [sort, setSort] = useState("");

//   // Pagination commandes
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   // Charger données
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [productsRes, cartRes, ordersRes] = await Promise.all([
//           axios.get(`${API_BASE}/api/products/allProducts`, { withCredentials: true }),
//           axios.get(`${API_BASE}/api/cart/get`, { withCredentials: true }),
//           axios.get(`${API_BASE}/api/commandes/clientOrders?page=${page}&limit=5`, { withCredentials: true }),
//         ]);

//         setProducts(productsRes.data);
//         setCart(cartRes.data);
//         setOrders(ordersRes.data.orders || []);
//         setTotalPages(ordersRes.data.totalPages);
//       } catch (err) {
//         console.error("Erreur dashboard client:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [page]);

//   // Ajouter au panier
//   const addToCart = async (productId: string) => {
//     try {
//       const res = await axios.post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity: 1 },
//         { withCredentials: true }
//       );
//       setCart(res.data);
//       toast.success("Produit ajouté au panier !");
//     } catch (err) {
//       toast.error("Erreur ajout panier");
//     }
//   };

//   // Modifier quantité panier
//   const updateQuantity = async (productId: string, quantity: number) => {
//     try {
//       if (quantity <= 0) return removeFromCart(productId);
//       const res = await axios.post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity },
//         { withCredentials: true }
//       );
//       setCart(res.data);
//     } catch {
//       toast.error("Erreur mise à jour panier");
//     }
//   };

//   // Supprimer article
//   const removeFromCart = async (productId: string) => {
//     try {
//       const res = await axios.delete(`${API_BASE}/api/cart/delete/${productId}`, { withCredentials: true });
//       setCart(res.data);
//       toast.success("Produit supprimé du panier");
//     } catch {
//       toast.error("Erreur suppression panier");
//     }
//   };

//   // Passer commande
//   const createOrder = async () => {
//     if (!cart || cart.items.length === 0) return;

//     try {
//       const products = cart.items.map((item) => ({
//         product: item.productId._id,
//         quantity: item.quantity,
//       }));

//       const res = await axios.post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       );

//       setOrders([res.data.order, ...orders]);
//       setCart({ ...cart, items: [] });
//       toast.success("Commande validée ✅");
//     } catch {
//       toast.error("Erreur commande");
//     }
//   };

//   if (loading) return <p className="text-center text-lg">Chargement...</p>;

//   // Filtrage produits
//   const filteredProducts = products
//     .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
//     .filter((p) => (category ? p.category === category : true))
//     .filter((p) => (minPrice !== null ? p.price >= minPrice : true))
//     .filter((p) => (maxPrice !== null ? p.price <= maxPrice : true))
//     .sort((a, b) => {
//       if (sort === "price-asc") return a.price - b.price;
//       if (sort === "price-desc") return b.price - a.price;
//       if (sort === "newest") return b._id.localeCompare(a._id);
//       return 0;
//     });

//   return (
//     <div className="flex flex-col md:flex-row h-screen">
//       <Toaster />
//       {/* Sidebar */}
//       <div className="w-full md:w-1/4 bg-gray-800 text-white p-5 space-y-4">
//         <h1 className="text-2xl font-bold mb-6">Dashboard Client</h1>
//         <button onClick={() => setActiveTab("products")} className={`block w-full text-left p-2 rounded ${activeTab === "products" ? "bg-green-600" : "hover:bg-gray-700"}`}>Produits</button>
//         <button onClick={() => setActiveTab("cart")} className={`block w-full text-left p-2 rounded ${activeTab === "cart" ? "bg-green-600" : "hover:bg-gray-700"}`}>Mon Panier</button>
//         <button onClick={() => setActiveTab("orders")} className={`block w-full text-left p-2 rounded ${activeTab === "orders" ? "bg-green-600" : "hover:bg-gray-700"}`}>Mes Commandes</button>
//       </div>

//       {/* Contenu */}
//       <div className="flex-1 p-6 overflow-y-auto">
//         {activeTab === "products" && (
//           <div>
//             <h2 className="text-2xl font-bold mb-4">Tous les produits</h2>
//             {/* Filtres */}
//             <div className="flex flex-wrap gap-3 mb-6">
//               <input type="text" placeholder="Recherche..." value={search} onChange={(e) => setSearch(e.target.value)} className="border p-2 rounded" />
//               <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
//                 <option value="">Toutes catégories</option>
//                 <option value="fruits">Fruits</option>
//                 <option value="legumes">Légumes</option>
//                 <option value="cereales">Céréales</option>
//               </select>
//               <input type="number" placeholder="Prix min" value={minPrice ?? ""} onChange={(e) => setMinPrice(e.target.value ? parseInt(e.target.value) : null)} className="border p-2 rounded w-28" />
//               <input type="number" placeholder="Prix max" value={maxPrice ?? ""} onChange={(e) => setMaxPrice(e.target.value ? parseInt(e.target.value) : null)} className="border p-2 rounded w-28" />
//               <select value={sort} onChange={(e) => setSort(e.target.value)} className="border p-2 rounded">
//                 <option value="">Trier par</option>
//                 <option value="price-asc">Prix croissant</option>
//                 <option value="price-desc">Prix décroissant</option>
//                 <option value="newest">Nouveautés</option>
//               </select>
//             </div>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {filteredProducts.map((p) => (
//                 <div key={p._id} className="p-4 border rounded-xl shadow bg-white">
//                   {p.imageUrl && <img src={p.imageUrl} alt={p.name} className="w-full h-40 object-cover rounded" />}
//                   <h3 className="font-semibold text-lg mt-2">{p.name}</h3>
//                   <p className="text-sm text-gray-500">{p.description}</p>
//                   <p className="mt-2 font-bold">{p.price} GNF</p>
//                   <button onClick={() => addToCart(p._id)} className="mt-2 px-3 py-1 bg-green-600 text-white rounded-xl hover:bg-green-700">Ajouter au panier</button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === "cart" && (
//           <div>
//             <h2 className="text-2xl font-bold mb-4">Mon Panier</h2>
//             {cart && cart.items.length > 0 ? (
//               <div className="space-y-3">
//                 {cart.items.map((item) => (
//                   <div key={item.productId._id} className="p-3 border rounded flex justify-between items-center">
//                     <div>
//                       <p className="font-medium">{item.productId.name}</p>
//                       <p>{item.quantity} × {item.productId.price} GNF</p>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <button onClick={() => updateQuantity(item.productId._id, item.quantity - 1)} className="px-2 bg-gray-200 rounded">-</button>
//                       <span>{item.quantity}</span>
//                       <button onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} className="px-2 bg-gray-200 rounded">+</button>
//                       <button onClick={() => removeFromCart(item.productId._id)} className="ml-2 text-red-600">🗑</button>
//                     </div>
//                   </div>
//                 ))}
//                 <p className="font-bold text-right">
//                   Total: {cart.items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0)} GNF
//                 </p>
//                 <button onClick={createOrder} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
//                   Passer la commande
//                 </button>
//                 <p className="text-sm text-gray-500 mt-2">Livraison estimée: {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
//               </div>
//             ) : (
//               <p className="text-gray-500">Votre panier est vide</p>
//             )}
//           </div>
//         )}

//         {activeTab === "orders" && (
//           <div>
//             <h2 className="text-2xl font-bold mb-4">Mes Commandes</h2>
//             {orders.length > 0 ? (
//               <div className="space-y-4">
//                 {orders.map((order) => (
//                   <div key={order._id} className="p-4 border rounded bg-white shadow">
//                     <div className="flex justify-between">
//                       <p className="font-bold">Commande #{order._id.slice(-6)}</p>
//                       <span className={`px-2 py-1 rounded text-white ${order.status === "en attente" ? "bg-orange-500" : order.status === "validée" ? "bg-green-600" : "bg-blue-600"}`}>{order.status}</span>
//                     </div>
//                     <ul className="list-disc ml-5 text-sm text-gray-700">
//                       {order.products.map((item) => (
//                         <li key={item.product._id}>{item.product.name} × {item.quantity}</li>
//                       ))}
//                     </ul>
//                     <p className="mt-2 font-bold">Total: {order.totalAmount} GNF</p>
//                     <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
//                   </div>
//                 ))}
//                 <div className="flex gap-2 mt-4">
//                   <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-3 py-1 border rounded">Précédent</button>
//                   <span>Page {page} / {totalPages}</span>
//                   <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1 border rounded">Suivant</button>
//                 </div>
//               </div>
//             ) : (
//               <p className="text-gray-500">Aucune commande pour le moment</p>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


// super

// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import api from "../services/Api";

// type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
// };

// type CartItem = {
//   productId: Product;
//   quantity: number;
// };

// type Cart = {
//   items: CartItem[];
// };

// type Order = {
//   _id: string;
//   products: { product: Product; quantity: number }[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);

//   // Charger les produits
//   useEffect(() => {
//     axios
//       .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
//       .then((res) => setProducts(res.data))
//       .catch(() => toast.error("Erreur chargement produits"));
//   }, []);

//   // Charger le panier
//   const fetchCart = () => {
//     axios
//       .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
//       .then((res) => setCart(res.data))
//       .catch(() => toast.error("Erreur chargement panier"));
//   };

//   // Charger les commandes
//   const fetchOrders = () => {
//     axios
//       .get(`${API_BASE}/api/commandes/clientOrders`, {
//         withCredentials: true,
//       })
//       .then((res) => setOrders(res.data.orders))
//       .catch(() => toast.error("Erreur chargement commandes"));
//   };

//   useEffect(() => {
//     fetchCart();
//     fetchOrders();
//   }, []);

//   // Ajouter un produit au panier
//   // const addToCart = (productId: string) => {
//   //   axios
//   //     .post(
//   //       `${API_BASE}/api/cart/add`,
//   //       { productId, quantity: 1 },
//   //       { withCredentials: true }
//   //     )
//   //     .then(() => {
//   //       toast.success("Produit ajouté au panier");
//   //       fetchCart();
//   //     })
//   //     .catch(() => toast.error("Erreur ajout panier"));
//   // };
// // Ajouter un produit au panier
// const addToCart = (productId: string) => {
//   api.post("/cart/add", { productId, quantity: 1 })
//     .then(() => {
//       toast.success("Produit ajouté au panier");
//       fetchCart();
//     })
//     .catch(() => toast.error("Erreur ajout panier"));
// };
//   // Supprimer un produit du panier
//   const removeFromCart = (productId: string) => {
//     axios
//       .delete(`${API_BASE}/api/cart/delete/${productId}`, {
//         withCredentials: true,
//       })
//       .then(() => {
//         toast.success("Produit supprimé du panier");
//         fetchCart();
//       })
//       .catch(() => toast.error("Erreur suppression panier"));
//   };

//   // Passer une commande
//   const createOrder = () => {
//     if (!cart || cart.items.length === 0) {
//       return toast.error("Panier vide");
//     }

//     const products = cart.items.map((item) => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//     }));

//     axios
//       .post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Commande validée ✅");
//         fetchCart();
//         fetchOrders();
//       })
//       .catch(() => toast.error("Erreur création commande"));
//   };

//   return (
//     <div className="p-6 space-y-10">
//       {/* Produits */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">🛍 Produits</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {products.map((p) => (
//             <div
//               key={p._id}
//               className="border rounded-xl shadow p-4 flex flex-col"
//             >
//               {p.imageUrl && (
//                 <img
//                   src={p.imageUrl}
//                   alt={p.name}
//                   className="w-full h-40 object-cover rounded-md mb-3"
//                 />
//               )}
//               <h3 className="font-semibold">{p.name}</h3>
//               <p className="text-sm text-gray-500">{p.category}</p>
//               <p className="font-bold mt-2">{p.price} GNF</p>
//               <button
//                 onClick={() => addToCart(p._id)}
//                 className="mt-3 bg-green-600 text-white px-3 py-2 rounded-xl hover:bg-green-700"
//               >
//                 Ajouter au panier
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Panier */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">🛒 Mon Panier</h2>
//         {cart && cart.items.length > 0 ? (
//           <div className="space-y-4">
//             {cart.items.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="flex justify-between items-center border-b pb-2"
//               >
//                 <span>
//                   {item.productId.name} ({item.quantity})
//                 </span>
//                 <button
//                   onClick={() => removeFromCart(item.productId._id)}
//                   className="text-red-600 hover:underline"
//                 >
//                   Supprimer
//                 </button>
//               </div>
//             ))}
//             <button
//               onClick={createOrder}
//               className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
//             >
//               Passer la commande
//             </button>
//           </div>
//         ) : (
//           <p className="text-gray-500">Votre panier est vide</p>
//         )}
//       </section>

//       {/* Commandes */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">📦 Mes Commandes</h2>
//         {orders.length > 0 ? (
//           <div className="space-y-4">
//             {orders.map((order) => (
//               <div
//                 key={order._id}
//                 className="border rounded-lg p-4 shadow space-y-2"
//               >
//                 <p>
//                   <span className="font-semibold">Total:</span>{" "}
//                   {order.totalAmount} GNF
//                 </p>
//                 <p>
//                   <span className="font-semibold">Statut:</span>{" "}
//                   <span
//                     className={`px-2 py-1 rounded text-white ${
//                       order.status === "en attente"
//                         ? "bg-orange-500"
//                         : order.status === "validée"
//                         ? "bg-green-600"
//                         : "bg-blue-600"
//                     }`}
//                   >
//                     {order.status}
//                   </span>
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   Commande du {new Date(order.createdAt).toLocaleDateString()}
//                 </p>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-gray-500">Aucune commande trouvée</p>
//         )}
//       </section>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";

// interface IUser {
//   id: string;
//   pseudo?: string;
//   email?: string;
//   role?: string;
// }

// interface IProduct {
//   _id: string;
//   name: string;
//   description?: string;
//   price: number;
//   quantity?: number;
//   category?: string;
//   producer?: any;
// }

// interface ICartItem {
//   _id?: string;
//   productId: IProduct | string;
//   quantity: number;
// }

// interface IOrder {
//   _id: string;
//   client?: any;
//   products: { product: IProduct | string; quantity: number }[];
//   totalAmount?: number;
//   status?: string;
//   createdAt?: string;
// }

// // ---------- Helpers API ----------
// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// function authHeaders() {
//   // Le token peut être stocké en localStorage par le front après login
//   const token = localStorage.getItem("token");
//   return token ? { Authorization: `Bearer ${token}` } : {};
// }

// async function fetchJSON(url: string, opts: RequestInit = {}) {
//   const headers = { "Content-Type": "application/json", ...authHeaders(), ...(opts.headers || {}) };
//   const res = await fetch(url, { ...opts, headers, credentials: 'include' });
//   if (!res.ok) {
//     const errText = await res.text();
//     throw new Error(errText || res.statusText);
//   }
//   return res.json();
// }

// // Products
// async function apiGetProducts(): Promise<IProduct[]> {
//   return fetchJSON(`${API_BASE}/api/products/allProducts`);
// }

// // Cart
// async function apiGetCart() {
//   return fetchJSON(`${API_BASE}/api/cart/get`);
// }

// async function apiAddToCart(productId: string, quantity: number) {
//   return fetchJSON(`${API_BASE}/api/cart/add`, {
//     method: 'POST',
//     body: JSON.stringify({ productId, quantity }),
//   });
// }

// async function apiRemoveFromCart(productId: string) {
//   return fetchJSON(`${API_BASE}/api/cart/delete/${productId}`, {
//     method: 'DELETE',
//   });
// }

// // Orders
// async function apiCreateOrder(products: { product: string; quantity: number }[]) {
//   return fetchJSON(`${API_BASE}/api/commandes/createOrder`, {
//     method: 'POST',
//     body: JSON.stringify({ products }),
//   });
// }

// async function apiGetClientOrders(page = 1, limit = 10) {
//   return fetchJSON(`${API_BASE}/api/commandes/clientOrders?page=${page}&limit=${limit}`);
// }

// async function apiUpdateOrderStatus(orderId: string, status: string) {
//   return fetchJSON(`${API_BASE}/api/commandes/status/${orderId}`, {
//     method: 'PUT',
//     body: JSON.stringify({ status }),
//   });
// }

// // ---------- Small UI components ----------
// function Button({ children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
//   return (
//     <button
//       {...rest}
//       className={`px-3 py-1 rounded shadow-sm text-sm disabled:opacity-60 bg-green-600 hover:bg-green-700 text-white ${rest.className || ''}`}
//     >
//       {children}
//     </button>
//   );
// }

// // ---------- Main Dashboard Component ----------
// export default function DashboardClient() {
//   const [products, setProducts] = useState<IProduct[]>([]);
//   const [cart, setCart] = useState<{ items: ICartItem[] } | null>(null);
//   const [orders, setOrders] = useState<IOrder[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);

//   useEffect(() => {
//     loadAll();
//   }, []);

//   async function loadAll() {
//     setLoading(true);
//     try {
//       const [prods, cartRes, ordersRes] = await Promise.all([
//         apiGetProducts(),
//         apiGetCart().catch(() => null),
//         apiGetClientOrders(page, limit).catch(() => ({ orders: [] }))
//       ]);
//       setProducts(prods || []);
//       setCart(cartRes || null);
//       setOrders(ordersRes.orders || []);
//     } catch (err: any) {
//       console.error(err);
//       alert('Erreur chargement : ' + (err.message || err));
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Ajouter au panier
//   async function handleAddToCart(productId: string, quantity = 1) {
//     try {
//       await apiAddToCart(productId, quantity);
//       const cartRes = await apiGetCart();
//       setCart(cartRes);
//       alert('Produit ajouté au panier');
//     } catch (err: any) {
//       console.error(err);
//       alert('Erreur ajout panier: ' + (err.message || err));
//     }
//   }

//   async function handleRemoveFromCart(productId: string) {
//     if (!confirm("Supprimer cet article du panier ?")) return;
//     try {
//       const res = await apiRemoveFromCart(productId);
//       setCart(res);
//     } catch (err: any) {
//       console.error(err);
//       alert('Erreur suppression article: ' + (err.message || err));
//     }
//   }

//   // Modifier quantité: supprime puis ajoute la nouvelle quantité (backend add incrémente si existant)
//   async function handleUpdateQuantity(productId: string, newQty: number) {
//     if (newQty <= 0) {
//       return handleRemoveFromCart(productId);
//     }
//     try {
//       // Il n'y a pas d'endpoint "update" : on supprime puis on ajoute la nouvelle quantité.
//       await apiRemoveFromCart(productId);
//       await apiAddToCart(productId, newQty);
//       const cartRes = await apiGetCart();
//       setCart(cartRes);
//     } catch (err: any) {
//       console.error(err);
//       alert('Erreur mise à jour quantité: ' + (err.message || err));
//     }
//   }

//   // Créer commande à partir du panier
//   async function handleCreateOrderFromCart() {
//     if (!cart || !cart.items.length) return alert('Panier vide');
//     if (!confirm('Valider la commande pour tous les articles du panier ?')) return;

//     try {
//       const productsForOrder = cart.items.map(i => ({ product: typeof i.productId === 'string' ? i.productId : (i.productId as IProduct)._id, quantity: i.quantity }));
//       const res = await apiCreateOrder(productsForOrder);
//       alert('Commande créée');
//       // recharger commandes et panier
//       const [cartRes, ordersRes] = await Promise.all([apiGetCart().catch(() => null), apiGetClientOrders(page, limit).catch(() => ({ orders: [] }))]);
//       setCart(cartRes);
//       setOrders(ordersRes.orders || []);
//     } catch (err: any) {
//       console.error(err);
//       alert('Erreur création commande: ' + (err.message || err));
//     }
//   }

//   async function handleRefreshOrders() {
//     try {
//       const res = await apiGetClientOrders(page, limit);
//       setOrders(res.orders || []);
//     } catch (err: any) {
//       console.error(err);
//       alert('Erreur chargement commandes: ' + (err.message || err));
//     }
//   }

//   async function handleRequestOrderModification(orderId: string) {
//     // Le backend fourni n'expose pas de route pour le client modifier/supprimer directement.
//     // Ici on propose d'envoyer une demande au producteur/admin via une mise à jour de status "annulation demandée"
//     if (!confirm('Demander l\'annulation/modification de cette commande ?')) return;
//     try {
//       await apiUpdateOrderStatus(orderId, 'annulation demandée');
//       alert('Demande envoyée');
//       handleRefreshOrders();
//     } catch (err: any) {
//       console.error(err);
//       alert('Impossible d\'envoyer la demande: ' + (err.message || err));
//     }
//   }

//   // ---------- Render ----------
//   return (
//     <div className="max-w-6xl mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Dashboard Client</h1>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Products */}
//         <section className="col-span-2 bg-white rounded shadow p-4">
//           <div className="flex items-center justify-between mb-3">
//             <h2 className="text-lg font-semibold">Tous les produits</h2>
//             <div>
//               <Button onClick={() => loadAll()}>Rafraîchir</Button>
//             </div>
//           </div>

//           {loading ? (
//             <div>Chargement...</div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {products.map(prod => (
//                 <article key={prod._id} className="border rounded p-3 flex flex-col justify-between">
//                   <div>
//                     <h3 className="font-semibold text-md">{prod.name}</h3>
//                     <p className="text-sm text-gray-600 line-clamp-2">{prod.description}</p>
//                     <p className="mt-2 font-medium">Prix: {prod.price} GNF</p>
//                     <p className="text-xs text-gray-500">Stock: {prod.quantity ?? 0}</p>
//                   </div>
//                   <div className="flex items-center gap-2 mt-3">
//                     <input type="number" defaultValue={1} min={1} className="w-20 p-1 border rounded" id={`qty-${prod._id}`} />
//                     <Button onClick={() => {
//                       const el = document.getElementById(`qty-${prod._id}`) as HTMLInputElement | null;
//                       const qty = el ? Math.max(1, Number(el.value)) : 1;
//                       handleAddToCart(prod._id, qty);
//                     }}>
//                       Ajouter au panier
//                     </Button>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* Cart */}
//         <aside className="bg-white rounded shadow p-4">
//           <h2 className="text-lg font-semibold mb-2">Mon panier</h2>
//           {!cart || !cart.items || cart.items.length === 0 ? (
//             <div className="text-gray-500">Votre panier est vide</div>
//           ) : (
//             <div className="space-y-3">
//               {cart.items.map(item => (
//                 <div key={(item as any)._id || (typeof item.productId === 'string' ? item.productId : (item.productId as IProduct)._id)} className="flex items-center justify-between gap-2 border p-2 rounded">
//                   <div>
//                     <div className="font-medium">{typeof item.productId === 'string' ? 'Produit' : (item.productId as IProduct).name}</div>
//                     <div className="text-sm text-gray-500">Quantité: {item.quantity}</div>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <input type="number" className="w-16 p-1 border rounded" defaultValue={item.quantity} min={0}
//                       onBlur={(e) => handleUpdateQuantity(typeof item.productId === 'string' ? item.productId : (item.productId as IProduct)._id, Math.max(0, Number((e.target as HTMLInputElement).value)))}
//                     />
//                     <button className="text-red-600 text-sm" onClick={() => handleRemoveFromCart(typeof item.productId === 'string' ? item.productId : (item.productId as IProduct)._id)}>Supprimer</button>
//                   </div>
//                 </div>
//               ))}

//               <div className="flex justify-end">
//                 <Button onClick={handleCreateOrderFromCart}>Commander</Button>
//               </div>
//             </div>
//           )}
//         </aside>
//       </div>

//       {/* Orders list */}
//       <section className="mt-6 bg-white p-4 rounded shadow">
//         <div className="flex items-center justify-between mb-3">
//           <h2 className="text-lg font-semibold">Mes commandes</h2>
//           <div>
//             <Button onClick={() => handleRefreshOrders()}>Rafraîchir</Button>
//           </div>
//         </div>

//         {orders.length === 0 ? (
//           <div className="text-gray-500">Aucune commande trouvée</div>
//         ) : (
//           <div className="space-y-3">
//             {orders.map(o => (
//               <div key={o._id} className="border rounded p-3">
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <div className="font-medium">Commande #{o._id}</div>
//                     <div className="text-xs text-gray-500">Créée: {o.createdAt ? new Date(o.createdAt).toLocaleString() : ''}</div>
//                     <div className="text-sm">Montant: {o.totalAmount ?? '-'} GNF</div>
//                     <div className="text-sm">Statut: {o.status}</div>
//                   </div>
//                   <div className="flex flex-col items-end gap-2">
//                     <Button onClick={() => handleRequestOrderModification(o._id)}>Demander modification / annulation</Button>
//                     <a className="text-sm underline cursor-pointer" onClick={() => navigator.clipboard.writeText(JSON.stringify(o))}>Copier details</a>
//                   </div>
//                 </div>

//                 <div className="mt-3">
//                   <h4 className="font-semibold">Articles</h4>
//                   <ul className="list-disc pl-5">
//                     {o.products.map((p, i) => (
//                       <li key={i} className="text-sm">{typeof p.product === 'string' ? p.product : (p.product as IProduct).name} — qty: {p.quantity}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//     </div>
//   );
// }





// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";

// type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
// };

// type CartItem = {
//   productId: Product;
//   quantity: number;
// };

// type Cart = {
//   items: CartItem[];
// };

// type Order = {
//   _id: string;
//   products: { product: Product; quantity: number }[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);

//   // Charger les produits
//   useEffect(() => {
//     axios
//       .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
//       .then((res) => setProducts(res.data))
//       .catch(() => toast.error("Erreur chargement produits"));
//   }, []);

//   // Charger le panier
//   const fetchCart = () => {
//     axios
//       .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
//       .then((res) => setCart(res.data))
//       .catch(() => toast.error("Erreur chargement panier"));
//   };

//   // Charger les commandes
//   const fetchOrders = () => {
//     axios
//       .get(`${API_BASE}/api/commandes/clientOrders`, {
//         withCredentials: true,
//       })
//       .then((res) => setOrders(res.data.orders))
//       .catch(() => toast.error("Erreur chargement commandes"));
//   };

//   useEffect(() => {
//     fetchCart();
//     fetchOrders();
//   }, []);

//   // Ajouter un produit au panier
//   const addToCart = (productId: string) => {
//     axios
//       .post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity: 1 },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Produit ajouté au panier");
//         fetchCart();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         toast.error("Erreur ajout panier");
//       });
//   };

//   // Supprimer un produit du panier
//   const removeFromCart = (productId: string) => {
//     axios
//       .delete(`${API_BASE}/api/cart/delete/${productId}`, {
//         withCredentials: true,
//       })
//       .then(() => {
//         toast.success("Produit supprimé du panier");
//         fetchCart();
//       })
//       .catch(() => toast.error("Erreur suppression panier"));
//   };

//   // Passer une commande
//   const createOrder = () => {
//     if (!cart || cart.items.length === 0) {
//       return toast.error("Panier vide");
//     }

//     const products = cart.items.map((item) => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//     }));

//     axios
//       .post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Commande validée ✅");
//         fetchCart();
//         fetchOrders();
//       })
//       .catch(() => toast.error("Erreur création commande"));
//   };

//   return (
//     <div className="p-6 space-y-10">
//       {/* Produits */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">🛍 Produits</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {products.map((p) => (
//             <div
//               key={p._id}
//               className="border rounded-xl shadow p-4 flex flex-col"
//             >
//               {p.imageUrl && (
//                 <img
//                   src={p.imageUrl}
//                   alt={p.name}
//                   className="w-full h-40 object-cover rounded-md mb-3"
//                 />
//               )}
//               <h3 className="font-semibold">{p.name}</h3>
//               <p className="text-sm text-gray-500">{p.category}</p>
//               <p className="font-bold mt-2">{p.price} GNF</p>
//               <button
//                 onClick={() => addToCart(p._id)}
//                 className="mt-3 bg-green-600 text-white px-3 py-2 rounded-xl hover:bg-green-700"
//               >
//                 Ajouter au panier
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Panier */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">🛒 Mon Panier</h2>
//         {cart && cart.items.length > 0 ? (
//           <div className="space-y-4">
//             {cart.items.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="flex justify-between items-center border-b pb-2"
//               >
//                 <span>
//                   {item.productId.name} ({item.quantity})
//                 </span>
//                 <button
//                   onClick={() => removeFromCart(item.productId._id)}
//                   className="text-red-600 hover:underline"
//                 >
//                   Supprimer
//                 </button>
//               </div>
//             ))}
//             <button
//               onClick={createOrder}
//               className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
//             >
//               Passer la commande
//             </button>
//           </div>
//         ) : (
//           <p className="text-gray-500">Votre panier est vide</p>
//         )}
//       </section>

//       {/* Commandes */}
//       <section>
//         <h2 className="text-2xl font-bold mb-4">📦 Mes Commandes</h2>
//         {orders.length > 0 ? (
//           <div className="space-y-4">
//             {orders.map((order) => (
//               <div
//                 key={order._id}
//                 className="border rounded-lg p-4 shadow space-y-2"
//               >
//                 <p>
//                   <span className="font-semibold">Total:</span>{" "}
//                   {order.totalAmount} GNF
//                 </p>
//                 <p>
//                   <span className="font-semibold">Statut:</span>{" "}
//                   <span
//                     className={`px-2 py-1 rounded text-white ${
//                       order.status === "en attente"
//                         ? "bg-orange-500"
//                         : order.status === "validée"
//                         ? "bg-green-600"
//                         : "bg-blue-600"
//                     }`}
//                   >
//                     {order.status}
//                   </span>
//                 </p>
//                 <p className="text-sm text-gray-500">
//                   Commande du {new Date(order.createdAt).toLocaleDateString()}
//                 </p>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-gray-500">Aucune commande trouvée</p>
//         )}
//       </section>
//     </div>
//   );
// }

// amelioration du design

// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";

// type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
// };

// type CartItem = {
//   productId: Product;
//   quantity: number;
// };

// type Cart = {
//   items: CartItem[];
// };

// type Order = {
//   _id: string;
//   products: { product: Product; quantity: number }[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [activeTab, setActiveTab] = useState("products");
//   const [isLoading, setIsLoading] = useState({
//     products: true,
//     cart: true,
//     orders: true
//   });

//   // Charger les produits
//   useEffect(() => {
//     setIsLoading(prev => ({ ...prev, products: true }));
//     axios
//       .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
//       .then((res) => {
//         setProducts(res.data);
//         setIsLoading(prev => ({ ...prev, products: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement produits");
//         setIsLoading(prev => ({ ...prev, products: false }));
//       });
//   }, []);

//   // Charger le panier
//   const fetchCart = () => {
//     setIsLoading(prev => ({ ...prev, cart: true }));
//     axios
//       .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
//       .then((res) => {
//         setCart(res.data);
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement panier");
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       });
//   };

//   // Charger les commandes
//   const fetchOrders = () => {
//     setIsLoading(prev => ({ ...prev, orders: true }));
//     axios
//       .get(`${API_BASE}/api/commandes/clientOrders`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setOrders(res.data.orders);
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement commandes");
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       });
//   };

//   useEffect(() => {
//     fetchCart();
//     fetchOrders();
//   }, []);

//   // Ajouter un produit au panier
//   const addToCart = (productId: string) => {
//     axios
//       .post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity: 1 },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Produit ajouté au panier");
//         fetchCart();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         toast.error("Erreur ajout panier");
//       });
//   };

//   // Supprimer un produit du panier
//   const removeFromCart = (productId: string) => {
//     axios
//       .delete(`${API_BASE}/api/cart/delete/${productId}`, {
//         withCredentials: true,
//       })
//       .then(() => {
//         toast.success("Produit supprimé du panier");
//         fetchCart();
//       })
//       .catch(() => toast.error("Erreur suppression panier"));
//   };

//   // Passer une commande
//   const createOrder = () => {
//     if (!cart || cart.items.length === 0) {
//       return toast.error("Panier vide");
//     }

//     const products = cart.items.map((item) => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//     }));

//     axios
//       .post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Commande validée ✅");
//         fetchCart();
//         fetchOrders();
//         setActiveTab("orders");
//       })
//       .catch(() => toast.error("Erreur création commande"));
//   };

//   // Calculer le total du panier
//   const calculateCartTotal = () => {
//     if (!cart || !cart.items.length) return 0;
//     return cart.items.reduce((total, item) => {
//       return total + (item.productId.price * item.quantity);
//     }, 0);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       {/* En-tête avec onglets */}
//       <header className="bg-white rounded-xl shadow-sm p-4 mb-6 sticky top-4 z-10">
//         <h1 className="text-2xl font-bold text-gray-800 mb-4">Mon Dashboard</h1>
//         <div className="flex flex-wrap gap-2 border-b border-gray-200">
//           <button
//             onClick={() => setActiveTab("products")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "products" 
//               ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             🛍 Produits
//           </button>
//           <button
//             onClick={() => setActiveTab("cart")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all relative ${activeTab === "cart" 
//               ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             🛒 Panier
//             {cart && cart.items.length > 0 && (
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                 {cart.items.length}
//               </span>
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab("orders")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "orders" 
//               ? "bg-blue-50 text-blue-600 border-b-2 border-blue-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             📦 Commandes
//           </button>
//         </div>
//       </header>

//       <main className="space-y-8">
//         {/* Section Produits */}
//         {activeTab === "products" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-xl font-bold text-gray-800">Tous les produits</h2>
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Rechercher un produit..."
//                   className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                 />
//                 <svg
//                   className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                   />
//                 </svg>
//               </div>
//             </div>

//             {isLoading.products ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {[...Array(6)].map((_, i) => (
//                   <div key={i} className="border rounded-xl shadow p-4 flex flex-col animate-pulse">
//                     <div className="bg-gray-300 h-40 rounded-md mb-3"></div>
//                     <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
//                     <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
//                     <div className="h-4 bg-gray-300 rounded w-1/4 mt-2"></div>
//                     <div className="h-10 bg-gray-300 rounded mt-3"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {products.map((p) => (
//                   <div
//                     key={p._id}
//                     className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
//                   >
//                     {p.imageUrl ? (
//                       <img
//                         src={p.imageUrl}
//                         alt={p.name}
//                         className="w-full h-48 object-cover"
//                       />
//                     ) : (
//                       <div className="w-full h-48 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-center">
//                         <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     )}
//                     <div className="p-4 flex flex-col flex-grow">
//                       <h3 className="font-semibold text-gray-800">{p.name}</h3>
//                       <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block self-start mt-1">
//                         {p.category}
//                       </p>
//                       <p className="text-sm text-gray-600 mt-2 line-clamp-2">{p.description}</p>
//                       <div className="mt-auto pt-4 flex justify-between items-center">
//                         <p className="font-bold text-blue-600">{p.price.toLocaleString()} GNF</p>
//                         <button
//                           onClick={() => addToCart(p._id)}
//                           className="bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors flex items-center text-sm"
//                         >
//                           <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                           </svg>
//                           Ajouter
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}

//         {/* Section Panier */}
//         {activeTab === "cart" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-6">Mon Panier</h2>
            
//             {isLoading.cart ? (
//               <div className="space-y-4">
//                 {[...Array(3)].map((_, i) => (
//                   <div key={i} className="flex justify-between items-center border-b pb-4 animate-pulse">
//                     <div className="flex items-center space-x-4">
//                       <div className="bg-gray-300 h-16 w-16 rounded-md"></div>
//                       <div>
//                         <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
//                         <div className="h-3 bg-gray-300 rounded w-24"></div>
//                       </div>
//                     </div>
//                     <div className="h-8 bg-gray-300 rounded w-24"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : cart && cart.items.length > 0 ? (
//               <div className="space-y-6">
//                 {cart.items.map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-6"
//                   >
//                     <div className="flex items-center space-x-4">
//                       {item.productId.imageUrl ? (
//                         <img
//                           src={item.productId.imageUrl}
//                           alt={item.productId.name}
//                           className="w-16 h-16 object-cover rounded-md"
//                         />
//                       ) : (
//                         <div className="w-16 h-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-md flex items-center justify-center">
//                           <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                           </svg>
//                         </div>
//                       )}
//                       <div>
//                         <h3 className="font-medium text-gray-800">{item.productId.name}</h3>
//                         <p className="text-sm text-gray-500">{item.productId.category}</p>
//                         <p className="font-semibold text-blue-600 mt-1">{item.productId.price.toLocaleString()} GNF</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center space-x-4 self-end sm:self-auto">
//                       <div className="flex items-center border border-gray-300 rounded-lg">
//                         <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">-</button>
//                         <span className="px-3 py-1">{item.quantity}</span>
//                         <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">+</button>
//                       </div>
//                       <button
//                         onClick={() => removeFromCart(item.productId._id)}
//                         className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
//                         title="Supprimer"
//                       >
//                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 ))}
                
//                 <div className="bg-gray-50 p-4 rounded-lg mt-6">
//                   <div className="flex justify-between items-center mb-2">
//                     <span className="text-gray-600">Sous-total</span>
//                     <span className="font-semibold">{calculateCartTotal().toLocaleString()} GNF</span>
//                   </div>
//                   <div className="flex justify-between items-center mb-4">
//                     <span className="text-gray-600">Frais de livraison</span>
//                     <span className="font-semibold">0 GNF</span>
//                   </div>
//                   <div className="flex justify-between items-center pt-4 border-t border-gray-200">
//                     <span className="text-lg font-bold text-gray-800">Total</span>
//                     <span className="text-lg font-bold text-blue-600">{calculateCartTotal().toLocaleString()} GNF</span>
//                   </div>
                  
//                   <button
//                     onClick={createOrder}
//                     className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium mt-4 flex items-center justify-center"
//                   >
//                     <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                     </svg>
//                     Passer la commande
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center py-12">
//                 <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-600">Votre panier est vide</h3>
//                 <p className="mt-2 text-gray-500">Ajoutez des produits pour les voir apparaître ici</p>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Voir les produits
//                 </button>
//               </div>
//             )}
//           </section>
//         )}

//         {/* Section Commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-6">Mes Commandes</h2>
            
//             {isLoading.orders ? (
//               <div className="space-y-4">
//                 {[...Array(3)].map((_, i) => (
//                   <div key={i} className="border rounded-lg p-4 shadow-sm space-y-3 animate-pulse">
//                     <div className="h-4 bg-gray-300 rounded w-1/4"></div>
//                     <div className="h-4 bg-gray-300 rounded w-1/3"></div>
//                     <div className="h-3 bg-gray-300 rounded w-1/2"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : orders.length > 0 ? (
//               <div className="space-y-4">
//                 {orders.map((order) => (
//                   <div
//                     key={order._id}
//                     className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow"
//                   >
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
//                       <div>
//                         <p className="text-sm text-gray-500">N° de commande</p>
//                         <p className="font-medium text-gray-800">{order._id}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Date</p>
//                         <p className="font-medium text-gray-800">
//                           {new Date(order.createdAt).toLocaleDateString('fr-FR', {
//                             day: '2-digit',
//                             month: 'long',
//                             year: 'numeric',
//                             hour: '2-digit',
//                             minute: '2-digit'
//                           })}
//                         </p>
//                       </div>
//                       <div className="md:text-right">
//                         <p className="text-sm text-gray-500">Total</p>
//                         <p className="font-bold text-blue-600 text-lg">{order.totalAmount.toLocaleString()} GNF</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
//                       <span
//                         className={`px-3 py-1 rounded-full text-sm font-medium ${
//                           order.status === "en attente"
//                             ? "bg-orange-100 text-orange-800"
//                             : order.status === "validée"
//                             ? "bg-green-100 text-green-800"
//                             : "bg-blue-100 text-blue-800"
//                         }`}
//                       >
//                         {order.status}
//                       </span>
                      
//                       <button className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
//                         Voir les détails
//                         <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-12">
//                 <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-600">Aucune commande trouvée</h3>
//                 <p className="mt-2 text-gray-500">Lorsque vous passerez une commande, elle apparaîtra ici</p>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//                 >
//                   Voir les produits
//                 </button>
//               </div>
//             )}
//           </section>
//         )}
//       </main>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import MainLayout from "../layouts/MainLayout";

// type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
// };

// type CartItem = {
//   productId: Product;
//   quantity: number;
// };

// type Cart = {
//   items: CartItem[];
// };

// type Order = {
//   _id: string;
//   products: { product: Product; quantity: number }[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [activeTab, setActiveTab] = useState("products");
//   const [isLoading, setIsLoading] = useState({
//     products: true,
//     cart: true,
//     orders: true
//   });

//   // Charger les produits
//   useEffect(() => {
//     setIsLoading(prev => ({ ...prev, products: true }));
//     axios
//       .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
//       .then((res) => {
//         setProducts(res.data);
//         setIsLoading(prev => ({ ...prev, products: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement produits");
//         setIsLoading(prev => ({ ...prev, products: false }));
//       });
//   }, []);

//   // Charger le panier
//   const fetchCart = () => {
//     setIsLoading(prev => ({ ...prev, cart: true }));
//     axios
//       .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
//       .then((res) => {
//         setCart(res.data);
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement panier");
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       });
//   };

//   // Charger les commandes
//   const fetchOrders = () => {
//     setIsLoading(prev => ({ ...prev, orders: true }));
//     axios
//       .get(`${API_BASE}/api/commandes/clientOrders`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setOrders(res.data.orders);
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement commandes");
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       });
//   };

//   useEffect(() => {
//     fetchCart();
//     fetchOrders();
//   }, []);

//   // Ajouter un produit au panier
//   const addToCart = (productId: string) => {
//     axios
//       .post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity: 1 },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Produit ajouté au panier");
//         fetchCart();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         toast.error("Erreur ajout panier");
//       });
//   };

//   // Supprimer un produit du panier
//   const removeFromCart = (productId: string) => {
//     axios
//       .delete(`${API_BASE}/api/cart/delete/${productId}`, {
//         withCredentials: true,
//       })
//       .then(() => {
//         toast.success("Produit supprimé du panier");
//         fetchCart();
//       })
//       .catch(() => toast.error("Erreur suppression panier"));
//   };

//   // Passer une commande
//   const createOrder = () => {
//     if (!cart || cart.items.length === 0) {
//       return toast.error("Panier vide");
//     }

//     const products = cart.items.map((item) => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//     }));

//     axios
//       .post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Commande validée ✅");
//         fetchCart();
//         fetchOrders();
//         setActiveTab("orders");
//       })
//       .catch(() => toast.error("Erreur création commande"));
//   };

//   // Calculer le total du panier
//   const calculateCartTotal = () => {
//     if (!cart || !cart.items.length) return 0;
//     return cart.items.reduce((total, item) => {
//       return total + (item.productId.price * item.quantity);
//     }, 0);
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-green-50 p-4 md:p-6">
//       {/* En-tête avec onglets */}
//       <header className="bg-white rounded-xl shadow-sm p-4 mb-6 sticky top-4 z-10">
//         <h1 className="text-2xl font-bold text-green-800 mb-4">Mon Dashboard</h1>
//         <div className="flex flex-wrap gap-2 border-b border-gray-200">
//           <button
//             onClick={() => setActiveTab("products")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "products" 
//               ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             🛍 Produits
//           </button>
//           <button
//             onClick={() => setActiveTab("cart")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all relative ${activeTab === "cart" 
//               ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             🛒 Panier
//             {cart && cart.items.length > 0 && (
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                 {cart.items.length}
//               </span>
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab("orders")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "orders" 
//               ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             📦 Commandes
//           </button>
//         </div>
//       </header>

//       <main className="space-y-8">
//         {/* Section Produits */}
//         {activeTab === "products" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-xl font-bold text-green-800">Tous les produits</h2>
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Rechercher un produit..."
//                   className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                 />
//                 <svg
//                   className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                   />
//                 </svg>
//               </div>
//             </div>

//             {isLoading.products ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {[...Array(6)].map((_, i) => (
//                   <div key={i} className="border rounded-xl shadow p-4 flex flex-col animate-pulse">
//                     <div className="bg-gray-300 h-40 rounded-md mb-3"></div>
//                     <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
//                     <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
//                     <div className="h-4 bg-gray-300 rounded w-1/4 mt-2"></div>
//                     <div className="h-10 bg-gray-300 rounded mt-3"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {products.map((p) => (
//                   <div
//                     key={p._id}
//                     className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
//                   >
//                     {p.imageUrl ? (
//                       <img
//                         src={p.imageUrl}
//                         alt={p.name}
//                         className="w-full h-48 object-cover"
//                       />
//                     ) : (
//                       <div className="w-full h-48 bg-gradient-to-r from-green-50 to-teal-50 flex items-center justify-center">
//                         <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     )}
//                     <div className="p-4 flex flex-col flex-grow">
//                       <h3 className="font-semibold text-gray-800">{p.name}</h3>
//                       <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block self-start mt-1">
//                         {p.category}
//                       </p>
//                       <p className="text-sm text-gray-600 mt-2 line-clamp-2">{p.description}</p>
//                       <div className="mt-auto pt-4 flex justify-between items-center">
//                         <p className="font-bold text-green-600">{p.price.toLocaleString()} GNF</p>
//                         <button
//                           onClick={() => addToCart(p._id)}
//                           className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center text-sm"
//                         >
//                           <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                           </svg>
//                           Ajouter
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}
//        {activeTab === "cart" && (
//   <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//     <h2 className="text-xl font-bold text-gray-800 mb-6">Mon Panier</h2>

//     {isLoading.cart ? (
//       <div className="space-y-4">
//         {[...Array(3)].map((_, i) => (
//           <div key={i} className="flex justify-between items-center border-b pb-4 animate-pulse">
//             <div className="flex items-center space-x-4">
//               <div className="bg-gray-300 h-16 w-16 rounded-md"></div>
//               <div>
//                 <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
//                 <div className="h-3 bg-gray-300 rounded w-24"></div>
//               </div>
//             </div>
//             <div className="h-8 bg-gray-300 rounded w-24"></div>
//           </div>
//         ))}
//       </div>
//     ) : cart && cart.items.length > 0 ? (
//       <div className="space-y-6">
//         {cart.items
//           .filter(item => item?.productId?.price) // filtre les items invalides
//           .map((item, idx) => (
//             <div
//               key={idx}
//               className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-6"
//             >
//               <div className="flex items-center space-x-4">
//                 {item.productId.imageUrl ? (
//                   <img
//                     src={item.productId.imageUrl}
//                     alt={item.productId.name ?? "Produit"}
//                     className="w-16 h-16 object-cover rounded-md"
//                   />
//                 ) : (
//                   <div className="w-16 h-16 bg-gradient-to-r from-green-50 to-teal-50 rounded-md flex items-center justify-center">
//                     <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                 )}
//                 <div>
//                   <h3 className="font-medium text-gray-800">{item.productId.name ?? "Produit inconnu"}</h3>
//                   <p className="text-sm text-gray-500">{item.productId.category ?? "Catégorie inconnue"}</p>
//                   <p className="font-semibold text-green-600 mt-1">
//                     {item.productId.price.toLocaleString()} GNF
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-4 self-end sm:self-auto">
//                 <div className="flex items-center border border-gray-300 rounded-lg">
//                   <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">-</button>
//                   <span className="px-3 py-1">{item.quantity}</span>
//                   <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">+</button>
//                 </div>
//                 <button
//                   onClick={() => removeFromCart(item.productId._id)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
//                   title="Supprimer"
//                 >
//                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           ))}

//         <div className="bg-green-50 p-4 rounded-lg mt-6">
//           <div className="flex justify-between items-center mb-2">
//             <span className="text-gray-600">Sous-total</span>
//             <span className="font-semibold">{calculateCartTotal().toLocaleString()} GNF</span>
//           </div>
//           <div className="flex justify-between items-center mb-4">
//             <span className="text-gray-600">Frais de livraison</span>
//             <span className="font-semibold">0 GNF</span>
//           </div>
//           <div className="flex justify-between items-center pt-4 border-t border-green-200">
//             <span className="text-lg font-bold text-gray-800">Total</span>
//             <span className="text-lg font-bold text-green-600">{calculateCartTotal().toLocaleString()} GNF</span>
//           </div>

//           <button
//             onClick={createOrder}
//             className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium mt-4 flex items-center justify-center"
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//             </svg>
//             Passer la commande
//           </button>
//         </div>
//       </div>
//     ) : (
//       <div className="text-center py-12">
//         <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//         </svg>
//         <h3 className="mt-4 text-lg font-medium text-gray-600">Votre panier est vide</h3>
//         <p className="mt-2 text-gray-500">Ajoutez des produits pour les voir apparaître ici</p>
//         <button
//           onClick={() => setActiveTab("products")}
//           className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//         >
//           Voir les produits
//         </button>
//       </div>
//     )}
//   </section>
// )}

//         {/* Section Commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-6">Mes Commandes</h2>
            
//             {isLoading.orders ? (
//               <div className="space-y-4">
//                 {[...Array(3)].map((_, i) => (
//                   <div key={i} className="border rounded-lg p-4 shadow-sm space-y-3 animate-pulse">
//                     <div className="h-4 bg-gray-300 rounded w-1/4"></div>
//                     <div className="h-4 bg-gray-300 rounded w-1/3"></div>
//                     <div className="h-3 bg-gray-300 rounded w-1/2"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : orders.length > 0 ? (
//               <div className="space-y-4">
//                 {orders.map((order) => (
//                   <div
//                     key={order._id}
//                     className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow"
//                   >
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
//                       <div>
//                         <p className="text-sm text-gray-500">N° de commande</p>
//                         <p className="font-medium text-gray-800">{order._id}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Date</p>
//                         <p className="font-medium text-gray-800">
//                           {new Date(order.createdAt).toLocaleDateString('fr-FR', {
//                             day: '2-digit',
//                             month: 'long',
//                             year: 'numeric',
//                             hour: '2-digit',
//                             minute: '2-digit'
//                           })}
//                         </p>
//                       </div>
//                       <div className="md:text-right">
//                         <p className="text-sm text-gray-500">Total</p>
//                         <p className="font-bold text-green-600 text-lg">{order.totalAmount.toLocaleString()} GNF</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
//                       <span
//                         className={`px-3 py-1 rounded-full text-sm font-medium ${
//                           order.status === "en attente"
//                             ? "bg-orange-100 text-orange-800"
//                             : order.status === "validée"
//                             ? "bg-green-100 text-green-800"
//                             : "bg-blue-100 text-blue-800"
//                         }`}
//                       >
//                         {order.status}
//                       </span>
                      
//                       <button className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center">
//                         Voir les détails
//                         <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                         </svg>
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-12">
//                 <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-600">Aucune commande trouvée</h3>
//                 <p className="mt-2 text-gray-500">Lorsque vous passerez une commande, elle apparaîtra ici</p>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//                 >
//                   Voir les produits
//                 </button>
//               </div>
//             )}
//           </section>
//         )}
//       </main>
//     </div>
//     </MainLayout>
//   );
// }

// import { useEffect, useState } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import MainLayout from "../layouts/MainLayout";

// type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
// };

// type CartItem = {
//   productId: Product;
//   quantity: number;
// };

// type Cart = {
//   items: CartItem[];
// };

// type Order = {
//   _id: string;
//   products: { product: Product; quantity: number }[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [activeTab, setActiveTab] = useState("products");
//   const [isLoading, setIsLoading] = useState({
//     products: true,
//     cart: true,
//     orders: true
//   });

//   // Charger les produits
//   useEffect(() => {
//     setIsLoading(prev => ({ ...prev, products: true }));
//     axios
//       .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
//       .then((res) => {
//         setProducts(res.data);
//         setIsLoading(prev => ({ ...prev, products: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement produits");
//         setIsLoading(prev => ({ ...prev, products: false }));
//       });
//   }, []);

//   // Charger le panier
//   const fetchCart = () => {
//     setIsLoading(prev => ({ ...prev, cart: true }));
//     axios
//       .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
//       .then((res) => {
//         setCart(res.data);
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement panier");
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       });
//   };

//   // Charger les commandes
//   const fetchOrders = () => {
//     setIsLoading(prev => ({ ...prev, orders: true }));
//     axios
//       .get(`${API_BASE}/api/commandes/clientOrders`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setOrders(res.data.orders);
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       })
//       .catch(() => {
//         toast.error("Erreur chargement commandes");
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       });
//   };

//   useEffect(() => {
//     fetchCart();
//     fetchOrders();
//   }, []);

//   // Ajouter un produit au panier
//   const addToCart = (productId: string) => {
//     axios
//       .post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity: 1 },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Produit ajouté au panier");
//         fetchCart();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         toast.error("Erreur ajout panier");
//       });
//   };

//   // Supprimer un produit du panier
//   const removeFromCart = (productId: string) => {
//     axios
//       .delete(`${API_BASE}/api/cart/delete/${productId}`, {
//         withCredentials: true,
//       })
//       .then(() => {
//         toast.success("Produit supprimé du panier");
//         fetchCart();
//       })
//       .catch(() => toast.error("Erreur suppression panier"));
//   };

//   // Passer une commande
//   const createOrder = () => {
//     if (!cart || cart.items.length === 0) {
//       return toast.error("Panier vide");
//     }

//     const products = cart.items.map((item) => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//     }));

//     axios
//       .post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       )
//       .then(() => {
//         toast.success("Commande validée ✅");
//         fetchCart();
//         fetchOrders();
//         setActiveTab("orders");
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         toast.error(err.response?.data?.message || "Erreur création commande");
//       });
//   };

//   // Annuler une commande
//   const cancelOrder = (orderId: string) => {
//     if (!confirm("Voulez-vous vraiment annuler cette commande ?")) return;

//     axios
//       .patch(`${API_BASE}/api/commandes/cancel/${orderId}`, {}, { withCredentials: true })
//       .then(() => {
//         toast.success("Commande annulée ❌");
//         fetchOrders();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         toast.error("Erreur annulation commande");
//       });
//   };

//   // Calculer le total du panier
//   const calculateCartTotal = () => {
//     if (!cart || !cart.items.length) return 0;
//     return cart.items.reduce((total, item) => {
//       return total + (item.productId.price * item.quantity);
//     }, 0);
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-green-50 p-4 md:p-6">
//       {/* En-tête avec onglets */}
//       <header className="bg-white rounded-xl shadow-sm p-4 mb-6 sticky top-4 z-10">
//         <h1 className="text-2xl font-bold text-green-800 mb-4">Mon Dashboard</h1>
//         <div className="flex flex-wrap gap-2 border-b border-gray-200">
//           <button
//             onClick={() => setActiveTab("products")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "products" 
//               ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             🛍 Produits
//           </button>
//           <button
//             onClick={() => setActiveTab("cart")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all relative ${activeTab === "cart" 
//               ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             🛒 Panier
//             {cart && cart.items.length > 0 && (
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                 {cart.items.length}
//               </span>
//             )}
//           </button>
//           <button
//             onClick={() => setActiveTab("orders")}
//             className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "orders" 
//               ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//               : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//           >
//             📦 Commandes
//           </button>
//         </div>
//       </header>

//       <main className="space-y-8">
//         {/* Section Produits */}
//         {activeTab === "products" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-xl font-bold text-green-800">Tous les produits</h2>
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Rechercher un produit..."
//                   className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                 />
//                 <svg
//                   className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                   />
//                 </svg>
//               </div>
//             </div>

//             {isLoading.products ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                 {[...Array(6)].map((_, i) => (
//                   <div key={i} className="border rounded-xl shadow p-4 flex flex-col animate-pulse">
//                     <div className="bg-gray-300 h-40 rounded-md mb-3"></div>
//                     <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
//                     <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
//                     <div className="h-4 bg-gray-300 rounded w-1/4 mt-2"></div>
//                     <div className="h-10 bg-gray-300 rounded mt-3"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {products.map((p) => (
//                   <div
//                     key={p._id}
//                     className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
//                   >
//                     {p.imageUrl ? (
//                       <img
//                         src={p.imageUrl}
//                         alt={p.name}
//                         className="w-full h-48 object-cover"
//                       />
//                     ) : (
//                       <div className="w-full h-48 bg-gradient-to-r from-green-50 to-teal-50 flex items-center justify-center">
//                         <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                         </svg>
//                       </div>
//                     )}
//                     <div className="p-4 flex flex-col flex-grow">
//                       <h3 className="font-semibold text-gray-800">{p.name}</h3>
//                       <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block self-start mt-1">
//                         {p.category}
//                       </p>
//                       <p className="text-sm text-gray-600 mt-2 line-clamp-2">{p.description}</p>
//                       <div className="mt-auto pt-4 flex justify-between items-center">
//                         <p className="font-bold text-green-600">{p.price.toLocaleString()} GNF</p>
//                         <button
//                           onClick={() => addToCart(p._id)}
//                           className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center text-sm"
//                         >
//                           <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                           </svg>
//                           Ajouter
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}
//        {activeTab === "cart" && (
//   <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//     <h2 className="text-xl font-bold text-gray-800 mb-6">Mon Panier</h2>

//     {isLoading.cart ? (
//       <div className="space-y-4">
//         {[...Array(3)].map((_, i) => (
//           <div key={i} className="flex justify-between items-center border-b pb-4 animate-pulse">
//             <div className="flex items-center space-x-4">
//               <div className="bg-gray-300 h-16 w-16 rounded-md"></div>
//               <div>
//                 <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
//                 <div className="h-3 bg-gray-300 rounded w-24"></div>
//               </div>
//             </div>
//             <div className="h-8 bg-gray-300 rounded w-24"></div>
//           </div>
//         ))}
//       </div>
//     ) : cart && cart.items.length > 0 ? (
//       <div className="space-y-6">
//         {cart.items
//           .filter(item => item?.productId?.price) // filtre les items invalides
//           .map((item, idx) => (
//             <div
//               key={idx}
//               className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-6"
//             >
//               <div className="flex items-center space-x-4">
//                 {item.productId.imageUrl ? (
//                   <img
//                     src={item.productId.imageUrl}
//                     alt={item.productId.name ?? "Produit"}
//                     className="w-16 h-16 object-cover rounded-md"
//                   />
//                 ) : (
//                   <div className="w-16 h-16 bg-gradient-to-r from-green-50 to-teal-50 rounded-md flex items-center justify-center">
//                     <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                     </svg>
//                   </div>
//                 )}
//                 <div>
//                   <h3 className="font-medium text-gray-800">{item.productId.name ?? "Produit inconnu"}</h3>
//                   <p className="text-sm text-gray-500">{item.productId.category ?? "Catégorie inconnue"}</p>
//                   <p className="font-semibold text-green-600 mt-1">
//                     {item.productId.price.toLocaleString()} GNF
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-center space-x-4 self-end sm:self-auto">
//                 <div className="flex items-center border border-gray-300 rounded-lg">
//                   <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">-</button>
//                   <span className="px-3 py-1">{item.quantity}</span>
//                   <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">+</button>
//                 </div>
//                 <button
//                   onClick={() => removeFromCart(item.productId._id)}
//                   className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
//                   title="Supprimer"
//                 >
//                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           ))}

//         <div className="bg-green-50 p-4 rounded-lg mt-6">
//           <div className="flex justify-between items-center mb-2">
//             <span className="text-gray-600">Sous-total</span>
//             <span className="font-semibold">{calculateCartTotal().toLocaleString()} GNF</span>
//           </div>
//           <div className="flex justify-between items-center mb-4">
//             <span className="text-gray-600">Frais de livraison</span>
//             <span className="font-semibold">0 GNF</span>
//           </div>
//           <div className="flex justify-between items-center pt-4 border-t border-green-200">
//             <span className="text-lg font-bold text-gray-800">Total</span>
//             <span className="text-lg font-bold text-green-600">{calculateCartTotal().toLocaleString()} GNF</span>
//           </div>

//           <button
//             onClick={createOrder}
//             className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium mt-4 flex items-center justify-center"
//           >
//             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//             </svg>
//             Passer la commande
//           </button>
//         </div>
//       </div>
//     ) : (
//       <div className="text-center py-12">
//         <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//         </svg>
//         <h3 className="mt-4 text-lg font-medium text-gray-600">Votre panier est vide</h3>
//         <p className="mt-2 text-gray-500">Ajoutez des produits pour les voir apparaître ici</p>
//         <button
//           onClick={() => setActiveTab("products")}
//           className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//         >
//           Voir les produits
//         </button>
//       </div>
//     )}
//   </section>
// )}

//         {/* Commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-6">Mes Commandes</h2>
            
//             {isLoading.orders ? (
//               <div className="space-y-4">
//                 {[...Array(3)].map((_, i) => (
//                   <div key={i} className="border rounded-lg p-4 shadow-sm space-y-3 animate-pulse">
//                     <div className="h-4 bg-gray-300 rounded w-1/4"></div>
//                     <div className="h-4 bg-gray-300 rounded w-1/3"></div>
//                     <div className="h-3 bg-gray-300 rounded w-1/2"></div>
//                   </div>
//                 ))}
//               </div>
//             ) : orders.length > 0 ? (
//               <div className="space-y-4">
//                 {orders.map((order) => (
//                   <div
//                     key={order._id}
//                     className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow"
//                   >
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
//                       <div>
//                         <p className="text-sm text-gray-500">N° de commande</p>
//                         <p className="font-medium text-gray-800">{order._id}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Date</p>
//                         <p className="font-medium text-gray-800">
//                           {new Date(order.createdAt).toLocaleDateString('fr-FR', {
//                             day: '2-digit',
//                             month: 'long',
//                             year: 'numeric',
//                             hour: '2-digit',
//                             minute: '2-digit'
//                           })}
//                         </p>
//                       </div>
//                       <div className="md:text-right">
//                         <p className="text-sm text-gray-500">Total</p>
//                         <p className="font-bold text-green-600 text-lg">{order.totalAmount.toLocaleString()} GNF</p>
//                       </div>
//                     </div>
                    
//                     <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
//                       <span
//                         className={`px-3 py-1 rounded-full text-sm font-medium ${
//                           order.status === "en attente"
//                             ? "bg-orange-100 text-orange-800"
//                             : order.status === "validée"
//                             ? "bg-green-100 text-green-800"
//                             : "bg-blue-100 text-blue-800"
//                         }`}
//                       >
//                         {order.status}
//                       </span>
                      
//                       <div className="flex items-center gap-3">
//                         {order.status === "en attente" && (
//                           <button
//                             onClick={() => cancelOrder(order._id)}
//                             className="text-red-600 hover:text-red-800 text-sm font-medium"
//                           >
//                             Annuler
//                           </button>
//                         )}
//                         <button className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center">
//                           Voir les détails
//                           <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                           </svg>
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-12">
//                 <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-600">Aucune commande trouvée</h3>
//                 <p className="mt-2 text-gray-500">Lorsque vous passerez une commande, elle apparaîtra ici</p>
//                 <button
//                   onClick={() => setActiveTab("products")}
//                   className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//                 >
//                   Voir les produits
//                 </button>
//               </div>
//             )}
//           </section>
//         )}
//       </main>
//     </div>
//     </MainLayout>
//   );
// }


// import { useEffect, useState } from "react";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";

// type Product = {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
//   imageUrl?: string;
// };

// type CartItem = {
//   productId: Product;
//   quantity: number;
// };

// type Cart = {
//   items: CartItem[];
// };

// type Order = {
//   _id: string;
//   products: { product: Product; quantity: number }[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// };

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function DashboardClient() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [cart, setCart] = useState<Cart | null>(null);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [activeTab, setActiveTab] = useState("products");
//   const [isLoading, setIsLoading] = useState({
//     products: true,
//     cart: true,
//     orders: true
//   });
//   const [message, setMessage] = useState<{text: string, type: 'success' | 'error'} | null>(null);

//   // Afficher un message temporaire
//   const showMessage = (text: string, type: 'success' | 'error' = 'success') => {
//     setMessage({ text, type });
//     setTimeout(() => setMessage(null), 3000);
//   };

//   // Charger les produits
//   useEffect(() => {
//     setIsLoading(prev => ({ ...prev, products: true }));
//     axios
//       .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
//       .then((res) => {
//         setProducts(res.data);
//         setIsLoading(prev => ({ ...prev, products: false }));
//       })
//       .catch(() => {
//         showMessage("Erreur lors du chargement des produits", "error");
//         setIsLoading(prev => ({ ...prev, products: false }));
//       });
//   }, []);

//   // Charger le panier
//   const fetchCart = () => {
//     setIsLoading(prev => ({ ...prev, cart: true }));
//     axios
//       .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
//       .then((res) => {
//         setCart(res.data);
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       })
//       .catch(() => {
//         showMessage("Erreur lors du chargement du panier", "error");
//         setIsLoading(prev => ({ ...prev, cart: false }));
//       });
//   };

//   // Charger les commandes
//   const fetchOrders = () => {
//     setIsLoading(prev => ({ ...prev, orders: true }));
//     axios
//       .get(`${API_BASE}/api/commandes/clientOrders`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setOrders(res.data.orders);
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       })
//       .catch(() => {
//         showMessage("Erreur lors du chargement des commandes", "error");
//         setIsLoading(prev => ({ ...prev, orders: false }));
//       });
//   };

//   useEffect(() => {
//     fetchCart();
//     fetchOrders();
//   }, []);

//   // Ajouter un produit au panier
//   const addToCart = (productId: string) => {
//     axios
//       .post(
//         `${API_BASE}/api/cart/add`,
//         { productId, quantity: 1 },
//         { withCredentials: true }
//       )
//       .then(() => {
//         showMessage("Produit ajouté au panier avec succès");
//         fetchCart();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         showMessage("Erreur lors de l'ajout au panier", "error");
//       });
//   };

//   // Supprimer un produit du panier
//   const removeFromCart = (productId: string) => {
//     axios
//       .delete(`${API_BASE}/api/cart/delete/${productId}`, {
//         withCredentials: true,
//       })
//       .then(() => {
//         showMessage("Produit supprimé du panier avec succès");
//         fetchCart();
//       })
//       .catch(() => showMessage("Erreur lors de la suppression du panier", "error"));
//   };

//   // Passer une commande
//   const createOrder = () => {
//     if (!cart || cart.items.length === 0) {
//       return showMessage("Votre panier est vide", "error");
//     }

//     const products = cart.items.map((item) => ({
//       product: item.productId._id,
//       quantity: item.quantity,
//     }));

//     axios
//       .post(
//         `${API_BASE}/api/commandes/createOrder`,
//         { products },
//         { withCredentials: true }
//       )
//       .then(() => {
//         showMessage("Commande validée avec succès ✅");
//         fetchCart();
//         fetchOrders();
//         setActiveTab("orders");
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         showMessage(err.response?.data?.message || "Erreur lors de la création de la commande", "error");
//       });
//   };

//   // Annuler une commande
//   const cancelOrder = (orderId: string) => {
//     if (!confirm("Voulez-vous vraiment annuler cette commande ?")) return;

//     axios
//       .patch(`${API_BASE}/api/commandes/cancel/${orderId}`, {}, { withCredentials: true })
//       .then(() => {
//         showMessage("Commande annulée avec succès ❌");
//         fetchOrders();
//       })
//       .catch((err) => {
//         console.error(err.response?.data || err.message);
//         showMessage("Erreur lors de l'annulation de la commande", "error");
//       });
//   };

//   // Calculer le total du panier
//   const calculateCartTotal = () => {
//     if (!cart || !cart.items.length) return 0;
//     return cart.items.reduce((total, item) => {
//       return total + (item.productId.price * item.quantity);
//     }, 0);
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-green-50 p-4 md:p-6">
//         {/* Message de notification intégré */}
//         {message && (
//           <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
//             message.type === 'success' 
//               ? 'bg-green-100 text-green-800 border border-green-200' 
//               : 'bg-red-100 text-red-800 border border-red-200'
//           }`}>
//             <div className="flex items-center">
//               {message.type === 'success' ? (
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                 </svg>
//               ) : (
//                 <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                 </svg>
//               )}
//               <span>{message.text}</span>
//             </div>
//           </div>
//         )}

//         {/* En-tête avec onglets */}
//         <header className="bg-white rounded-xl shadow-sm p-4 mb-6 sticky top-4 z-10">
//           <h1 className="text-2xl font-bold text-green-800 mb-4">Mon Dashboard</h1>
//           <div className="flex flex-wrap gap-2 border-b border-gray-200">
//             <button
//               onClick={() => setActiveTab("products")}
//               className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "products" 
//                 ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//                 : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//             >
//               🛍 Produits
//             </button>
//             <button
//               onClick={() => setActiveTab("cart")}
//               className={`px-4 py-2 rounded-t-lg font-medium transition-all relative ${activeTab === "cart" 
//                 ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//                 : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//             >
//               🛒 Panier
//               {cart && cart.items.length > 0 && (
//                 <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
//                   {cart.items.length}
//                 </span>
//               )}
//             </button>
//             <button
//               onClick={() => setActiveTab("orders")}
//               className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "orders" 
//                 ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
//                 : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
//             >
//               📦 Commandes
//             </button>
//           </div>
//         </header>

//         <main className="space-y-8">
//           {/* Section Produits */}
//           {activeTab === "products" && (
//             <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-xl font-bold text-green-800">Tous les produits</h2>
//                 <div className="relative">
//                   <input
//                     type="text"
//                     placeholder="Rechercher un produit..."
//                     className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
//                   />
//                   <svg
//                     className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                     xmlns="http://www.w3.org/2000/svg"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                     />
//                   </svg>
//                 </div>
//               </div>

//               {isLoading.products ? (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//                   {[...Array(6)].map((_, i) => (
//                     <div key={i} className="border rounded-xl shadow p-4 flex flex-col animate-pulse">
//                       <div className="bg-gray-300 h-40 rounded-md mb-3"></div>
//                       <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
//                       <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
//                       <div className="h-4 bg-gray-300 rounded w-1/4 mt-2"></div>
//                       <div className="h-10 bg-gray-300 rounded mt-3"></div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                   {products.map((p) => (
//                     <div
//                       key={p._id}
//                       className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
//                     >
//                       {p.imageUrl ? (
//                         <img
//                           src={p.imageUrl}
//                           alt={p.name}
//                           className="w-full h-48 object-cover"
//                         />
//                       ) : (
//                         <div className="w-full h-48 bg-gradient-to-r from-green-50 to-teal-50 flex items-center justify-center">
//                           <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                           </svg>
//                         </div>
//                       )}
//                       <div className="p-4 flex flex-col flex-grow">
//                         <h3 className="font-semibold text-gray-800">{p.name}</h3>
//                         <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block self-start mt-1">
//                           {p.category}
//                         </p>
//                         <p className="text-sm text-gray-600 mt-2 line-clamp-2">{p.description}</p>
//                         <div className="mt-auto pt-4 flex justify-between items-center">
//                           <p className="font-bold text-green-600">{p.price.toLocaleString()} GNF</p>
//                           <button
//                             onClick={() => addToCart(p._id)}
//                             className="bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center text-sm"
//                           >
//                             <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                             </svg>
//                             Ajouter
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </section>
//           )}
          
//           {/* Section Panier */}
//           {activeTab === "cart" && (
//             <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//               <h2 className="text-xl font-bold text-gray-800 mb-6">Mon Panier</h2>

//               {isLoading.cart ? (
//                 <div className="space-y-4">
//                   {[...Array(3)].map((_, i) => (
//                     <div key={i} className="flex justify-between items-center border-b pb-4 animate-pulse">
//                       <div className="flex items-center space-x-4">
//                         <div className="bg-gray-300 h-16 w-16 rounded-md"></div>
//                         <div>
//                           <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
//                           <div className="h-3 bg-gray-300 rounded w-24"></div>
//                         </div>
//                       </div>
//                       <div className="h-8 bg-gray-300 rounded w-24"></div>
//                     </div>
//                   ))}
//                 </div>
//               ) : cart && cart.items.length > 0 ? (
//                 <div className="space-y-6">
//                   {cart.items
//                     .filter(item => item?.productId?.price)
//                     .map((item, idx) => (
//                       <div
//                         key={idx}
//                         className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-6"
//                       >
//                         <div className="flex items-center space-x-4">
//                           {item.productId.imageUrl ? (
//                             <img
//                               src={item.productId.imageUrl}
//                               alt={item.productId.name ?? "Produit"}
//                               className="w-16 h-16 object-cover rounded-md"
//                             />
//                           ) : (
//                             <div className="w-16 h-16 bg-gradient-to-r from-green-50 to-teal-50 rounded-md flex items-center justify-center">
//                               <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//                               </svg>
//                             </div>
//                           )}
//                           <div>
//                             <h3 className="font-medium text-gray-800">{item.productId.name ?? "Produit inconnu"}</h3>
//                             <p className="text-sm text-gray-500">{item.productId.category ?? "Catégorie inconnue"}</p>
//                             <p className="font-semibold text-green-600 mt-1">
//                               {item.productId.price.toLocaleString()} GNF
//                             </p>
//                           </div>
//                         </div>

//                         <div className="flex items-center space-x-4 self-end sm:self-auto">
//                           <div className="flex items-center border border-gray-300 rounded-lg">
//                             <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">-</button>
//                             <span className="px-3 py-1">{item.quantity}</span>
//                             <button className="px-3 py-1 text-gray-600 hover:bg-gray-100">+</button>
//                           </div>
//                           <button
//                             onClick={() => removeFromCart(item.productId._id)}
//                             className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
//                             title="Supprimer"
//                           >
//                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                             </svg>
//                           </button>
//                         </div>
//                       </div>
//                     ))}

//                   <div className="bg-green-50 p-4 rounded-lg mt-6">
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-gray-600">Sous-total</span>
//                       <span className="font-semibold">{calculateCartTotal().toLocaleString()} GNF</span>
//                     </div>
//                     <div className="flex justify-between items-center mb-4">
//                       <span className="text-gray-600">Frais de livraison</span>
//                       <span className="font-semibold">0 GNF</span>
//                     </div>
//                     <div className="flex justify-between items-center pt-4 border-t border-green-200">
//                       <span className="text-lg font-bold text-gray-800">Total</span>
//                       <span className="text-lg font-bold text-green-600">{calculateCartTotal().toLocaleString()} GNF</span>
//                     </div>

//                     <button
//                       onClick={createOrder}
//                       className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium mt-4 flex items-center justify-center"
//                     >
//                       <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                       </svg>
//                       Passer la commande
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="text-center py-12">
//                   <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                   </svg>
//                   <h3 className="mt-4 text-lg font-medium text-gray-600">Votre panier est vide</h3>
//                   <p className="mt-2 text-gray-500">Ajoutez des produits pour les voir apparaître ici</p>
//                   <button
//                     onClick={() => setActiveTab("products")}
//                     className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//                   >
//                     Voir les produits
//                   </button>
//                 </div>
//               )}
//             </section>
//           )}

//           {/* Section Commandes */}
//           {activeTab === "orders" && (
//             <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
//               <h2 className="text-xl font-bold text-gray-800 mb-6">Mes Commandes</h2>
              
//               {isLoading.orders ? (
//                 <div className="space-y-4">
//                   {[...Array(3)].map((_, i) => (
//                     <div key={i} className="border rounded-lg p-4 shadow-sm space-y-3 animate-pulse">
//                       <div className="h-4 bg-gray-300 rounded w-1/4"></div>
//                       <div className="h-4 bg-gray-300 rounded w-1/3"></div>
//                       <div className="h-3 bg-gray-300 rounded w-1/2"></div>
//                     </div>
//                   ))}
//                 </div>
//               ) : orders.length > 0 ? (
//                 <div className="space-y-4">
//                   {orders.map((order) => (
//                     <div
//                       key={order._id}
//                       className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow"
//                     >
//                       <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
//                         <div>
//                           <p className="text-sm text-gray-500">N° de commande</p>
//                           <p className="font-medium text-gray-800">{order._id}</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-gray-500">Date</p>
//                           <p className="font-medium text-gray-800">
//                             {new Date(order.createdAt).toLocaleDateString('fr-FR', {
//                               day: '2-digit',
//                               month: 'long',
//                               year: 'numeric',
//                               hour: '2-digit',
//                               minute: '2-digit'
//                             })}
//                           </p>
//                         </div>
//                         <div className="md:text-right">
//                           <p className="text-sm text-gray-500">Total</p>
//                           <p className="font-bold text-green-600 text-lg">{order.totalAmount.toLocaleString()} GNF</p>
//                         </div>
//                       </div>
                      
//                       <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
//                         <span
//                           className={`px-3 py-1 rounded-full text-sm font-medium ${
//                             order.status === "en attente"
//                               ? "bg-orange-100 text-orange-800"
//                               : order.status === "validée"
//                               ? "bg-green-100 text-green-800"
//                               : "bg-blue-100 text-blue-800"
//                           }`}
//                         >
//                           {order.status}
//                         </span>
                        
//                         <div className="flex items-center gap-3">
//                           {order.status === "en attente" && (
//                             <button
//                               onClick={() => cancelOrder(order._id)}
//                               className="text-red-600 hover:text-red-800 text-sm font-medium"
//                             >
//                               Annuler
//                             </button>
//                           )}
//                           <button className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center">
//                             Voir les détails
//                             <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                             </svg>
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <div className="text-center py-12">
//                   <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                   </svg>
//                   <h3 className="mt-4 text-lg font-medium text-gray-600">Aucune commande trouvée</h3>
//                   <p className="mt-2 text-gray-500">Lorsque vous passerez une commande, elle apparaîtra ici</p>
//                   <button
//                     onClick={() => setActiveTab("products")}
//                     className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
//                   >
//                     Voir les produits
//                   </button>
//                 </div>
//               )}
//             </section>
//           )}
//         </main>
//       </div>
//     </MainLayout>
//   );
// }

import { useEffect, useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";

type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl?: string;
};

type CartItem = {
  productId: Product;
  quantity: number;
};

type Cart = {
  items: CartItem[];
};

type Order = {
  _id: string;
  products: { product: Product; quantity: number }[];
  totalAmount: number;
  status: string;
  createdAt: string;
};

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function DashboardClient() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Cart | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState("products");
  const [isLoading, setIsLoading] = useState({
    products: true,
    cart: true,
    orders: true
  });
  const [message, setMessage] = useState<{text: string, type: 'success' | 'error'} | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Afficher un message temporaire
  const showMessage = (text: string, type: 'success' | 'error' = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  // Charger les produits
  useEffect(() => {
    setIsLoading(prev => ({ ...prev, products: true }));
    axios
      .get(`${API_BASE}/api/products/allProducts`, { withCredentials: true })
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
        setIsLoading(prev => ({ ...prev, products: false }));
      })
      .catch(() => {
        showMessage("Erreur lors du chargement des produits", "error");
        setIsLoading(prev => ({ ...prev, products: false }));
      });
  }, []);

  // Filtrer les produits selon la recherche et la catégorie
  useEffect(() => {
    let result = products;
    
    // Filtre par recherche
    if (searchTerm) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Filtre par catégorie
    if (selectedCategory !== "all") {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, products]);

  // Charger le panier
  const fetchCart = () => {
    setIsLoading(prev => ({ ...prev, cart: true }));
    axios
      .get(`${API_BASE}/api/cart/get`, { withCredentials: true })
      .then((res) => {
        setCart(res.data);
        setIsLoading(prev => ({ ...prev, cart: false }));
      })
      .catch(() => {
        showMessage("Erreur lors du chargement du panier", "error");
        setIsLoading(prev => ({ ...prev, cart: false }));
      });
  };

  // Charger les commandes
  const fetchOrders = () => {
    setIsLoading(prev => ({ ...prev, orders: true }));
    axios
      .get(`${API_BASE}/api/commandes/clientOrders`, {
        withCredentials: true,
      })
      .then((res) => {
        setOrders(res.data.orders);
        setIsLoading(prev => ({ ...prev, orders: false }));
      })
      .catch(() => {
        showMessage("Erreur lors du chargement des commandes", "error");
        setIsLoading(prev => ({ ...prev, orders: false }));
      });
  };

  useEffect(() => {
    fetchCart();
    fetchOrders();
  }, []);

  // Ajouter un produit au panier
  const addToCart = (productId: string) => {
    axios
      .post(
        `${API_BASE}/api/cart/add`,
        { productId, quantity: 1 },
        { withCredentials: true }
      )
      .then(() => {
        showMessage("Produit ajouté au panier avec succès");
        fetchCart();
      })
      .catch((err) => {
        console.error(err.response?.data || err.message);
        showMessage("Erreur lors de l'ajout au panier", "error");
      });
  };

  // Mettre à jour la quantité d'un produit dans le panier
  const updateCartItemQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    axios
      .put(
        `${API_BASE}/api/cart/update`,
        { productId, quantity: newQuantity },
        { withCredentials: true }
      )
      .then(() => {
        showMessage("Quantité mise à jour");
        fetchCart();
      })
      .catch((err) => {
        console.error(err.response?.data || err.message);
        showMessage("Erreur lors de la mise à jour", "error");
      });
  };

  // Supprimer un produit du panier
  const removeFromCart = (productId: string) => {
    axios
      .delete(`${API_BASE}/api/cart/delete/${productId}`, {
        withCredentials: true,
      })
      .then(() => {
        showMessage("Produit supprimé du panier avec succès");
        fetchCart();
      })
      .catch(() => showMessage("Erreur lors de la suppression du panier", "error"));
  };

  // Passer une commande
  const createOrder = () => {
    if (!cart || cart.items.length === 0) {
      return showMessage("Votre panier est vide", "error");
    }

    const products = cart.items.map((item) => ({
      product: item.productId._id,
      quantity: item.quantity,
    }));

    axios
      .post(
        `${API_BASE}/api/commandes/createOrder`,
        { products },
        { withCredentials: true }
      )
      .then(() => {
        showMessage("Commande validée avec succès ✅");
        fetchCart();
        fetchOrders();
        setActiveTab("orders");
      })
      .catch((err) => {
        console.error(err.response?.data || err.message);
        showMessage(err.response?.data?.message || "Erreur lors de la création de la commande", "error");
      });
  };

  // Annuler une commande
  const cancelOrder = (orderId: string) => {
    if (!confirm("Voulez-vous vraiment annuler cette commande ?")) return;

    axios
      .patch(`${API_BASE}/api/commandes/cancel/${orderId}`, {}, { withCredentials: true })
      .then(() => {
        showMessage("Commande annulée avec succès ❌");
        fetchOrders();
      })
      .catch((err) => {
        console.error(err.response?.data || err.message);
        showMessage("Erreur lors de l'annulation de la commande", "error");
      });
  };

  // Calculer le total du panier
  const calculateCartTotal = () => {
    if (!cart || !cart.items.length) return 0;
    return cart.items.reduce((total, item) => {
      return total + (item.productId.price * item.quantity);
    }, 0);
  };

  // Obtenir les catégories uniques
  const categories = ["all", ...new Set(products.map(p => p.category))];

  return (
    <MainLayout>
      <div className="min-h-screen bg-green-50 p-4 md:p-6">
        {/* Message de notification intégré */}
        {message && (
          <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 flex items-center ${
            message.type === 'success' 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            <span>{message.text}</span>
            <button 
              onClick={() => setMessage(null)}
              className="ml-4 text-gray-500 hover:text-gray-700"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* En-tête avec onglets */}
        <header className="bg-white rounded-xl shadow-sm p-4 mb-6 sticky top-4 z-10">
          <h1 className="text-2xl font-bold text-green-800 mb-4">Mon Dashboard</h1>
          <div className="flex flex-wrap gap-2 border-b border-gray-200">
            <button
              onClick={() => setActiveTab("products")}
              className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "products" 
                ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
            >
              🛍 Produits
            </button>
            <button
              onClick={() => setActiveTab("cart")}
              className={`px-4 py-2 rounded-t-lg font-medium transition-all relative ${activeTab === "cart" 
                ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
            >
              🛒 Panier
              {cart && cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.items.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 rounded-t-lg font-medium transition-all ${activeTab === "orders" 
                ? "bg-green-50 text-green-600 border-b-2 border-green-600" 
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"}`}
            >
              📦 Commandes
            </button>
          </div>
        </header>

        <main className="space-y-8">
          {/* Section Produits */}
          {activeTab === "products" && (
            <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <h2 className="text-xl font-bold text-green-800">Tous les produits</h2>
                
                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Rechercher un produit..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none w-full"
                    />
                    <svg
                      className="w-5 h-5 absolute left-3 top-2.5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === "all" ? "Toutes les catégories" : category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {isLoading.products ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="border rounded-xl shadow p-4 flex flex-col animate-pulse">
                      <div className="bg-gray-300 h-40 rounded-md mb-3"></div>
                      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
                      <div className="h-4 bg-gray-300 rounded w-1/4 mt-2"></div>
                      <div className="h-10 bg-gray-300 rounded mt-3"></div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((p) => (
                    <div
                      key={p._id}
                      className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                    >
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.name}
                          className="w-full h-48 object-cover"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-r from-green-50 to-teal-50 flex items-center justify-center">
                          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                      <div className="p-4 flex flex-col flex-grow">
                        <h3 className="font-semibold text-gray-800">{p.name}</h3>
                        <p className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block self-start mt-1">
                          {p.category}
                        </p>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{p.description}</p>
                        
                        <div className="mt-3 flex justify-between items-center">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            p.quantity > 10 
                              ? "bg-green-100 text-green-800" 
                              : p.quantity > 0 
                                ? "bg-yellow-100 text-yellow-800" 
                                : "bg-red-100 text-red-800"
                          }`}>
                            {p.quantity > 0 ? `${p.quantity} en stock` : "Rupture de stock"}
                          </span>
                          <p className="font-bold text-green-600">{p.price.toLocaleString()} GNF</p>
                        </div>
                        
                        <div className="mt-auto pt-4">
                          <button
                            onClick={() => addToCart(p._id)}
                            disabled={p.quantity === 0}
                            className={`w-full px-3 py-2 rounded-lg transition-colors flex items-center justify-center text-sm ${
                              p.quantity === 0
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-green-600 text-white hover:bg-green-700"
                            }`}
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            {p.quantity === 0 ? "Rupture de stock" : "Ajouter au panier"}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-600">Aucun produit trouvé</h3>
                  <p className="mt-2 text-gray-500">Essayez de modifier vos critères de recherche</p>
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("all");
                    }}
                    className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              )}
            </section>
          )}
          
          {/* Section Panier */}
          {activeTab === "cart" && (
            <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Mon Panier</h2>

              {isLoading.cart ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex justify-between items-center border-b pb-4 animate-pulse">
                      <div className="flex items-center space-x-4">
                        <div className="bg-gray-300 h-16 w-16 rounded-md"></div>
                        <div>
                          <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
                          <div className="h-3 bg-gray-300 rounded w-24"></div>
                        </div>
                      </div>
                      <div className="h-8 bg-gray-300 rounded w-24"></div>
                    </div>
                  ))}
                </div>
              ) : cart && cart.items.length > 0 ? (
                <div className="space-y-6">
                  {cart.items
                    .filter(item => item?.productId?.price)
                    .map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-6"
                      >
                        <div className="flex items-center space-x-4">
                          {item.productId.imageUrl ? (
                            <img
                              src={item.productId.imageUrl}
                              alt={item.productId.name ?? "Produit"}
                              className="w-16 h-16 object-cover rounded-md"
                            />
                          ) : (
                            <div className="w-16 h-16 bg-gradient-to-r from-green-50 to-teal-50 rounded-md flex items-center justify-center">
                              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                          <div>
                            <h3 className="font-medium text-gray-800">{item.productId.name ?? "Produit inconnu"}</h3>
                            <p className="text-sm text-gray-500">{item.productId.category ?? "Catégorie inconnue"}</p>
                            <p className="font-semibold text-green-600 mt-1">
                              {item.productId.price.toLocaleString()} GNF
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 self-end sm:self-auto">
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button 
                              onClick={() => updateCartItemQuantity(item.productId._id, item.quantity - 1)}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                              -
                            </button>
                            <span className="px-3 py-1">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartItemQuantity(item.productId._id, item.quantity + 1)}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.productId._id)}
                            className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
                            title="Supprimer"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}

                  <div className="bg-green-50 p-4 rounded-lg mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Sous-total</span>
                      <span className="font-semibold">{calculateCartTotal().toLocaleString()} GNF</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600">Frais de livraison</span>
                      <span className="font-semibold">0 GNF</span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-green-200">
                      <span className="text-lg font-bold text-gray-800">Total</span>
                      <span className="text-lg font-bold text-green-600">{calculateCartTotal().toLocaleString()} GNF</span>
                    </div>

                    <button
                      onClick={createOrder}
                      className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium mt-4 flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Passer la commande
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-600">Votre panier est vide</h3>
                  <p className="mt-2 text-gray-500">Ajoutez des produits pour les voir apparaître ici</p>
                  <button
                    onClick={() => setActiveTab("products")}
                    className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Voir les produits
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section Commandes */}
          {activeTab === "orders" && (
            <section className="bg-white rounded-xl shadow-sm p-4 md:p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Mes Commandes</h2>
              
              {isLoading.orders ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="border rounded-lg p-4 shadow-sm space-y-3 animate-pulse">
                      <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                      <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order._id}
                      className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-500">N° de commande</p>
                          <p className="font-medium text-gray-800">{order._id.slice(-8)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Date</p>
                          <p className="font-medium text-gray-800">
                            {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <div className="md:text-right">
                          <p className="text-sm text-gray-500">Total</p>
                          <p className="font-bold text-green-600 text-lg">{order.totalAmount.toLocaleString()} GNF</p>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <p className="text-sm text-gray-500 mb-2">Produits</p>
                        <div className="flex flex-wrap gap-2">
                          {order.products.slice(0, 3).map((prod, index) => (
                            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              {prod.product.name} x{prod.quantity}
                            </span>
                          ))}
                          {order.products.length > 3 && (
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                              +{order.products.length - 3} autres
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            order.status === "en attente"
                              ? "bg-orange-100 text-orange-800"
                              : order.status === "validée"
                              ? "bg-green-100 text-green-800"
                              : order.status === "annulée"
                              ? "bg-red-100 text-red-800"
                              : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {order.status}
                        </span>
                        
                        <div className="flex items-center gap-3">
                          {order.status === "en attente" && (
                            <button
                              onClick={() => cancelOrder(order._id)}
                              className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center"
                            >
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              Annuler
                            </button>
                          )}
                          <button className="text-green-600 hover:text-green-800 text-sm font-medium flex items-center">
                            Voir les détails
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <h3 className="mt-4 text-lg font-medium text-gray-600">Aucune commande trouvée</h3>
                  <p className="mt-2 text-gray-500">Lorsque vous passerez une commande, elle apparaîtra ici</p>
                  <button
                    onClick={() => setActiveTab("products")}
                    className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Voir les produits
                  </button>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </MainLayout>
  );
}