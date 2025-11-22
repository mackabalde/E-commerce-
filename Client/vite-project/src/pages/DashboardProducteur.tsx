// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import MainLayout from "../layouts/MainLayout";


// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// const PRODUCTS_URL = `${API_BASE}/api/products`;
// const ORDERS_URL = `${API_BASE}/api/commandes`;

// export default function DashboardProducteur() {
//   const { user } = useAuth();

//   // Produits
//   const [myProducts, setMyProducts] = useState([]);
//   const [form, setForm] = useState({ name: "", description: "", price: "", quantity: "", imageUrl: "", category: "" });
//   const [loadingProducts, setLoadingProducts] = useState(true);

//   // Commandes reçues
//   const [orders, setOrders] = useState([]);
//   const [meta, setMeta] = useState({ currentPage: 1, totalPages: 1, totalOrders: 0 });
//   const [loadingOrders, setLoadingOrders] = useState(true);

//   // ---- PRODUITS ----
//   const fetchMyProducts = async () => {
//     try {
//       setLoadingProducts(true);
//       // get all then filter by producer
//       const { data } = await axios.get(`${PRODUCTS_URL}/allProducts`);
//       const mine = (data || []).filter(p => {
//         // p.producer est "populated" { _id, pseudo, email } côté backend
//         const prodId = p.producer?._id || p.producer;
//         return prodId === user?.id;
//       });
//       setMyProducts(mine);
//     } catch (e) {
//       console.error("Erreur produits producteur:", e);
//     } finally {
//       setLoadingProducts(false);
//     }
//   };

//   const createProduct = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         name: form.name,
//         description: form.description,
//         price: Number(form.price),
//         quantity: Number(form.quantity),
//         imageUrl: form.imageUrl || undefined,
//         category: form.category || undefined,
//       };
//       const { data } = await axios.post(`${PRODUCTS_URL}/create`, payload);
//       setMyProducts(prev => [...prev, data.product]);
//       setForm({ name: "", description: "", price: "", quantity: "", imageUrl: "", category: "" });
//     } catch (e) {
//       console.error("Erreur création produit:", e);
//     }
//   };

//   const updateProduct = async (id, partial) => {
//     try {
//       const { data } = await axios.put(`${PRODUCTS_URL}/update/${id}`, partial);
//       setMyProducts(prev => prev.map(p => (p._id === id ? data.product : p)));
//     } catch (e) {
//       console.error("Erreur modification produit:", e);
//     }
//   };

//   const deleteProduct = async (id) => {
//     try {
//       await axios.delete(`${PRODUCTS_URL}/delete/${id}`);
//       setMyProducts(prev => prev.filter(p => p._id !== id));
//     } catch (e) {
//       console.error("Erreur suppression produit:", e);
//     }
//   };

//   // ---- COMMANDES REÇUES ----
//   const fetchOrders = async (page = 1) => {
//     try {
//       setLoadingOrders(true);
//       const { data } = await axios.get(`${ORDERS_URL}/productOrders?page=${page}&limit=5`);
//       setOrders(data.orders || []);
//       setMeta({ currentPage: data.currentPage, totalPages: data.totalPages, totalOrders: data.totalOrders });
//     } catch (e) {
//       console.error("Erreur commandes producteur:", e);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   const updateOrderStatus = async (orderId, status) => {
//     try {
//       await axios.put(`${ORDERS_URL}/status/${orderId}`, { status });
//       // Recharger la page courante
//       fetchOrders(meta.currentPage);
//     } catch (e) {
//       console.error("Erreur maj statut commande:", e);
//     }
//   };

//   useEffect(() => {
//     fetchMyProducts();
//     fetchOrders(1);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [user?.id]);

//   return (
//     <MainLayout>
//       <div className="p-6 max-w-7xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6 text-green-600">Tableau de bord Producteur</h1>

//       {/* ---- SECTION PRODUITS ---- */}
//       <section className="mb-10">
//         <h2 className="text-xl font-semibold mb-4">Mes produits</h2>

//         {/* Formulaire création */}
//         <form onSubmit={createProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-2xl shadow mb-6">
//           <input
//             className="border rounded-xl px-3 py-2"
//             placeholder="Nom"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             required
//           />
//           <input
//             className="border rounded-xl px-3 py-2"
//             placeholder="Prix (GNF)"
//             type="number"
//             value={form.price}
//             onChange={(e) => setForm({ ...form, price: e.target.value })}
//             required
//           />
//           <input
//             className="border rounded-xl px-3 py-2"
//             placeholder="Quantité"
//             type="number"
//             value={form.quantity}
//             onChange={(e) => setForm({ ...form, quantity: e.target.value })}
//             required
//           />
//           <input
//             className="border rounded-xl px-3 py-2"
//             placeholder="Catégorie (ex: légumes)"
//             value={form.category}
//             onChange={(e) => setForm({ ...form, category: e.target.value })}
//           />
//           <input
//             className="border rounded-xl px-3 py-2 md:col-span-2"
//             placeholder="Image URL"
//             value={form.imageUrl}
//             onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
//           />
//           <textarea
//             className="border rounded-xl px-3 py-2 md:col-span-2"
//             placeholder="Description"
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//             required
//           />
//           <div className="md:col-span-2">
//             <button type="submit" className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700">
//               Créer le produit
//             </button>
//           </div>
//         </form>

//         {/* Liste des produits */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {loadingProducts ? (
//             <p>Chargement des produits...</p>
//           ) : myProducts.length === 0 ? (
//             <p>Aucun produit pour l’instant.</p>
//           ) : (
//             myProducts.map((p) => (
//               <div key={p._id} className="bg-white rounded-2xl shadow p-4">
//                 <img
//                   src={p.imageUrl || "/placeholder.jpg"}
//                   alt={p.name}
//                   className="w-full h-40 object-cover rounded-lg mb-3"
//                 />
//                 <h3 className="font-semibold">{p.name}</h3>
//                 <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>
//                 <div className="mt-2 flex items-center justify-between">
//                   <span className="font-semibold">{p.price} GNF</span>
//                   <span className="text-sm text-gray-600">Stock: {p.quantity}</span>
//                 </div>

//                 {/* Actions rapides */}
//                 <div className="mt-3 flex gap-2">
//                   <button
//                     onClick={() => updateProduct(p._id, { quantity: (p.quantity || 0) + 1 })}
//                     className="px-3 py-1 rounded-xl border"
//                   >
//                     + Stock
//                   </button>
//                   <button
//                     onClick={() => deleteProduct(p._id)}
//                     className="px-3 py-1 rounded-xl bg-red-600 text-white"
//                   >
//                     Supprimer
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </section>

//       {/* ---- SECTION COMMANDES REÇUES ---- */}
//       <section>
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="text-xl font-semibold">Commandes reçues</h2>
//           <span className="text-sm text-gray-600">Total : {meta.totalOrders}</span>
//         </div>

//         {loadingOrders ? (
//           <p>Chargement des commandes...</p>
//         ) : orders.length === 0 ? (
//           <p>Aucune commande contenant vos produits.</p>
//         ) : (
//           <div className="space-y-4">
//             {orders.map((order) => (
//               <div key={order._id} className="bg-white rounded-2xl shadow p-4">
//                 <div className="flex flex-wrap items-center justify-between gap-2">
//                   <div>
//                     <p className="font-semibold">Commande #{order._id}</p>
//                     <p className="text-sm text-gray-600">
//                       Client : {order.client?.pseudo || "—"} ({order.client?.email || "—"})
//                     </p>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <label className="text-sm">Statut :</label>
//                     <select
//                       defaultValue={order.status}
//                       onChange={(e) => updateOrderStatus(order._id, e.target.value)}
//                       className="border rounded-xl px-2 py-1"
//                     >
//                       <option value="en attente">en attente</option>
//                       <option value="validée">validée</option>
//                       <option value="livrée">livrée</option>
//                     </select>
//                   </div>
//                 </div>

//                 <ul className="mt-3 text-sm text-gray-700 list-disc pl-6">
//                   {order.products
//                     .filter(p => p.product) // déjà filtré côté backend pour ce producteur
//                     .map((p, i) => (
//                       <li key={i}>
//                         {p.product.name} × {p.quantity} — {p.product.price} GNF
//                       </li>
//                     ))}
//                 </ul>

//                 <div className="mt-2 text-right font-semibold">
//                   Total commande : {order.totalAmount} GNF
//                 </div>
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



// super


// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import MainLayout from "../layouts/MainLayout";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// const PRODUCTS_URL = `${API_BASE}/api/products`;
// const ORDERS_URL = `${API_BASE}/api/commandes`;

// export default function DashboardProducteur() {
//   const { user } = useAuth();

//   // Produits
//   const [myProducts, setMyProducts] = useState([]);
//   const [form, setForm] = useState({ name: "", description: "", price: "", quantity: "", imageUrl: "", category: "" });
//   const [loadingProducts, setLoadingProducts] = useState(true);
//   const [editingProduct, setEditingProduct] = useState(null);

//   // Commandes reçues
//   const [orders, setOrders] = useState([]);
//   const [meta, setMeta] = useState({ currentPage: 1, totalPages: 1, totalOrders: 0 });
//   const [loadingOrders, setLoadingOrders] = useState(true);

//   // ---- PRODUITS ----
//   // const fetchMyProducts = async () => {
//   //   try {
//   //     setLoadingProducts(true);
//   //     // get all then filter by producer
//   //     const { data } = await axios.get(`${PRODUCTS_URL}/allProducts`);
//   //     const mine = (data || []).filter(p => {
//   //       // p.producer est "populated" { _id, pseudo, email } côté backend
//   //       const prodId = p.producer?._id || p.producer;
//   //       return prodId === user?.id;
//   //     });
//   //     setMyProducts(mine);
//   //   } catch (e) {
//   //     console.error("Erreur produits producteur:", e);
//   //   } finally {
//   //     setLoadingProducts(false);
//   //   }
//   // };
// const fetchMyProducts = async () => {
//   try {
//     setLoadingProducts(true);

//     const { data } = await axios.get(`${PRODUCTS_URL}/myProducts`);
//     setMyProducts(data || []);
//   } catch (e) {
//     console.error("Erreur produits producteur:", e);
//   } finally {
//     setLoadingProducts(false);
//   }
// };


//   const createProduct = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         name: form.name,
//         description: form.description,
//         price: Number(form.price),
//         quantity: Number(form.quantity),
//         imageUrl: form.imageUrl || undefined,
//         category: form.category || undefined,
//       };
//       const { data } = await axios.post(`${PRODUCTS_URL}/create`, payload);
//       setMyProducts(prev => [...prev, data.product]);
//       setForm({ name: "", description: "", price: "", quantity: "", imageUrl: "", category: "" });
//     } catch (e) {
//       console.error("Erreur création produit:", e);
//     }
//   };

//   const updateProduct = async (id, partial) => {
//     try {
//       const { data } = await axios.put(`${PRODUCTS_URL}/update/${id}`, partial);
//       setMyProducts(prev => prev.map(p => (p._id === id ? data.product : p)));
//       setEditingProduct(null);
//     } catch (e) {
//       console.error("Erreur modification produit:", e);
//     }
//   };

//   const deleteProduct = async (id) => {
//     if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;
    
//     try {
//       await axios.delete(`${PRODUCTS_URL}/delete/${id}`);
//       setMyProducts(prev => prev.filter(p => p._id !== id));
//     } catch (e) {
//       console.error("Erreur suppression produit:", e);
//     }
//   };

//   // ---- COMMANDES REÇUES ----
//   const fetchOrders = async (page = 1) => {
//     try {
//       setLoadingOrders(true);
//       const { data } = await axios.get(`${ORDERS_URL}/productOrders?page=${page}&limit=5`);
//       setOrders(data.orders || []);
//       setMeta({ currentPage: data.currentPage, totalPages: data.totalPages, totalOrders: data.totalOrders });
//     } catch (e) {
//       console.error("Erreur commandes producteur:", e);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   const updateOrderStatus = async (orderId, status) => {
//     try {
//       await axios.put(`${ORDERS_URL}/status/${orderId}`, { status });
//       // Recharger la page courante
//       fetchOrders(meta.currentPage);
//     } catch (e) {
//       console.error("Erreur maj statut commande:", e);
//     }
//   };

//   useEffect(() => {
//     fetchMyProducts();
//     fetchOrders(1);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [user?.id]);

//   return (
//     <MainLayout>
//       <div className="p-4 md:p-6 max-w-7xl mx-auto">
//         <div className="mb-8">
//           <h1 className="text-2xl md:text-3xl font-bold text-green-700">Tableau de bord Producteur</h1>
//           <p className="text-gray-600 mt-2">Gérez vos produits et commandes en un seul endroit</p>
//         </div>

//         {/* ---- SECTION PRODUITS ---- */}
//         <section className="mb-12">
//           <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//             <h2 className="text-xl font-semibold text-gray-800 mb-2 md:mb-0">Mes produits</h2>
//             <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
//               {myProducts.length} produit{myProducts.length !== 1 ? 's' : ''}
//             </span>
//           </div>

//           {/* Formulaire création */}
//           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-8">
//             <h3 className="font-medium text-gray-700 mb-4">Ajouter un nouveau produit</h3>
//             <form onSubmit={createProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit</label>
//                 <input
//                   className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   placeholder="Ex: Tomates bio"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   required
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Prix (GNF)</label>
//                 <input
//                   className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   placeholder="Ex: 5000"
//                   type="number"
//                   min="0"
//                   value={form.price}
//                   onChange={(e) => setForm({ ...form, price: e.target.value })}
//                   required
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Quantité</label>
//                 <input
//                   className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   placeholder="Ex: 50"
//                   type="number"
//                   min="0"
//                   value={form.quantity}
//                   onChange={(e) => setForm({ ...form, quantity: e.target.value })}
//                   required
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
//                 <input
//                   className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   placeholder="Ex: légumes"
//                   value={form.category}
//                   onChange={(e) => setForm({ ...form, category: e.target.value })}
//                 />
//               </div>
              
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
//                 <input
//                   className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   placeholder="https://example.com/image.jpg"
//                   value={form.imageUrl}
//                   onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
//                 />
//               </div>
              
//               <div className="md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                 <textarea
//                   className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                   placeholder="Décrivez votre produit..."
//                   rows="3"
//                   value={form.description}
//                   onChange={(e) => setForm({ ...form, description: e.target.value })}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end pt-2">
//                 <button 
//                   type="submit" 
//                   className="bg-green-600 hover:bg-green-700 text-white font-medium px-5 py-2.5 rounded-lg transition flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                   </svg>
//                   Créer le produit
//                 </button>
//               </div>
//             </form>
//           </div>

//           {/* Liste des produits */}
//           {loadingProducts ? (
//             <div className="flex justify-center py-10">
//               <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-600"></div>
//             </div>
//           ) : myProducts.length === 0 ? (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16M9 9h6m-6 4h6m-6 4h6" />
//               </svg>
//               <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun produit</h3>
//               <p className="mt-1 text-gray-500">Commencez par ajouter votre premier produit.</p>
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {myProducts.map((p) => (
//                 <div key={p._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-transform hover:shadow-md">
//                   <div className="relative">
//                     <img
//                       src={p.imageUrl || "/placeholder.jpg"}
//                       alt={p.name}
//                       className="w-full h-48 object-cover"
//                     />
//                     <div className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
//                       {p.category || "Non catégorisé"}
//                     </div>
//                   </div>
                  
//                   <div className="p-4">
//                     <div className="flex justify-between items-start">
//                       <h3 className="font-semibold text-gray-800 text-lg">{p.name}</h3>
//                       <span className="font-bold text-green-700">{p.price.toLocaleString()} GNF</span>
//                     </div>
                    
//                     <p className="text-gray-600 text-sm mt-2 line-clamp-2">{p.description}</p>
                    
//                     <div className="flex items-center justify-between mt-4">
//                       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${p.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                         <svg xmlns="http://www.w3.org/2000/svg" className={`-ml-0.5 mr-1.5 h-4 w-4 ${p.quantity > 0 ? 'text-green-400' : 'text-red-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
//                         </svg>
//                         Stock: {p.quantity}
//                       </span>
                      
//                       <div className="flex space-x-2">
//                         <button
//                           onClick={() => setEditingProduct(p._id === editingProduct ? null : p._id)}
//                           className="text-blue-600 hover:text-blue-800 transition"
//                           title="Modifier"
//                         >
//                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                           </svg>
//                         </button>
//                         <button
//                           onClick={() => deleteProduct(p._id)}
//                           className="text-red-600 hover:text-red-800 transition"
//                           title="Supprimer"
//                         >
//                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                           </svg>
//                         </button>
//                       </div>
//                     </div>

//                     {/* Formulaire d'édition intégré */}
//                     {editingProduct === p._id && (
//                       <div className="mt-4 pt-4 border-t border-gray-100">
//                         <h4 className="font-medium text-gray-700 mb-2">Modifier le produit</h4>
//                         <div className="space-y-3">
//                           <div className="grid grid-cols-2 gap-3">
//                             <div>
//                               <label className="block text-xs text-gray-500 mb-1">Prix (GNF)</label>
//                               <input
//                                 type="number"
//                                 min="0"
//                                 defaultValue={p.price}
//                                 onBlur={(e) => updateProduct(p._id, { price: Number(e.target.value) })}
//                                 className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
//                               />
//                             </div>
//                             <div>
//                               <label className="block text-xs text-gray-500 mb-1">Quantité</label>
//                               <input
//                                 type="number"
//                                 min="0"
//                                 defaultValue={p.quantity}
//                                 onBlur={(e) => updateProduct(p._id, { quantity: Number(e.target.value) })}
//                                 className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
//                               />
//                             </div>
//                           </div>
//                           <button
//                             onClick={() => setEditingProduct(null)}
//                             className="text-xs text-gray-500 hover:text-gray-700"
//                           >
//                             Annuler
//                           </button>
//                         </div>
//                       </div>
//                     )}

//                     {/* Actions rapides */}
//                     <div className="mt-4 flex space-x-2">
//                       <button
//                         onClick={() => updateProduct(p._id, { quantity: (p.quantity || 0) + 1 })}
//                         className="flex-1 bg-green-50 text-green-700 hover:bg-green-100 text-sm font-medium py-2 px-3 rounded-lg transition flex items-center justify-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                         </svg>
//                         Ajouter stock
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* ---- SECTION COMMANDES REÇUES ---- */}
//         <section>
//           <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//             <h2 className="text-xl font-semibold text-gray-800 mb-2 md:mb-0">Commandes reçues</h2>
//             <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
//               {meta.totalOrders} commande{meta.totalOrders !== 1 ? 's' : ''} au total
//             </span>
//           </div>

//           {loadingOrders ? (
//             <div className="flex justify-center py-10">
//               <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-green-600"></div>
//             </div>
//           ) : orders.length === 0 ? (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//               </svg>
//               <h3 className="mt-4 text-lg font-medium text-gray-900">Aucune commande</h3>
//               <p className="mt-1 text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
//             </div>
//           ) : (
//             <div className="space-y-5">
//               {orders.map((order) => (
//                 <div key={order._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
//                   <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
//                     <div>
//                       <p className="font-semibold text-gray-800">Commande #{order._id.slice(-6).toUpperCase()}</p>
//                       <p className="text-sm text-gray-600 mt-1">
//                         Client : {order.client?.pseudo || "—"} ({order.client?.email || "—"})
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         {new Date(order.createdAt).toLocaleDateString('fr-FR', { 
//                           day: '2-digit', 
//                           month: 'long', 
//                           year: 'numeric',
//                           hour: '2-digit',
//                           minute: '2-digit'
//                         })}
//                       </p>
//                     </div>

//                     <div className="flex items-center gap-2">
//                       <span className="text-sm font-medium text-gray-700">Statut :</span>
//                       <select
//                         defaultValue={order.status}
//                         onChange={(e) => updateOrderStatus(order._id, e.target.value)}
//                         className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                       >
//                         <option value="en attente">En attente</option>
//                         <option value="validée">Validée</option>
//                         <option value="livrée">Livrée</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div className="bg-gray-50 rounded-lg p-3">
//                     <p className="text-sm font-medium text-gray-700 mb-2">Produits commandés :</p>
//                     <ul className="space-y-2">
//                       {order.products
//                         .filter(p => p.product) // déjà filtré côté backend pour ce producteur
//                         .map((p, i) => (
//                           <li key={i} className="flex justify-between text-sm">
//                             <span>{p.product.name} × {p.quantity}</span>
//                             <span className="font-medium">{(p.product.price * p.quantity).toLocaleString()} GNF</span>
//                           </li>
//                         ))}
//                     </ul>
//                   </div>

//                   <div className="mt-4 flex justify-between items-center">
//                     <div className="text-sm text-gray-500">
//                       {order.products.filter(p => p.product).length} article{order.products.filter(p => p.product).length > 1 ? 's' : ''}
//                     </div>
//                     <div className="text-lg font-bold text-green-700">
//                       Total : {order.totalAmount.toLocaleString()} GNF
//                     </div>
//                   </div>
//                 </div>
//               ))}

//               {/* Pagination */}
//               {meta.totalPages > 1 && (
//                 <div className="flex items-center justify-center gap-2 mt-8">
//                   <button
//                     disabled={meta.currentPage <= 1}
//                     onClick={() => fetchOrders(meta.currentPage - 1)}
//                     className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition flex items-center"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//                     </svg>
//                     Précédent
//                   </button>
                  
//                   <span className="px-4 py-2 text-sm text-gray-600">
//                     Page {meta.currentPage} sur {meta.totalPages}
//                   </span>
                  
//                   <button
//                     disabled={meta.currentPage >= meta.totalPages}
//                     onClick={() => fetchOrders(meta.currentPage + 1)}
//                     className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition flex items-center"
//                   >
//                     Suivant
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
//                     </svg>
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </section>
//       </div>
//     </MainLayout>
//   );
// }

// import { useEffect, useState, ChangeEvent, FormEvent } from "react";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";
// import { useAuth } from "../context/AuthContext";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// const PRODUCTS_URL = `${API_BASE}/api/products`;
// const ORDERS_URL = `${API_BASE}/api/commandes`;

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   // imageUrl?: string;
//   category?: string;
//   producer?: { _id: string; pseudo: string; email: string };
// }

// interface OrderProduct {
//   product: Product | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client?: { pseudo: string; email: string };
//   status: string;
//   products: OrderProduct[];
//   totalAmount: number;
//   createdAt: string;
// }

// interface FormState {
//   name: string;
//   description: string;
//   price: string;
//   quantity: string;
//   // imageUrl: string;
//   category: string;
// }

// interface Meta {
//   currentPage: number;
//   totalPages: number;
//   totalOrders: number;
// }

// export default function DashboardProducteur() {
//   const { user ,logout} = useAuth();

//   const [myProducts, setMyProducts] = useState<Product[]>([]);
//   const [form, setForm] = useState<FormState>({
//     name: "",
//     description: "",
//     price: "",
//     quantity: "",
//     // imageUrl: "",
//     category: "",
//   });
//   const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
//   const [editingProduct, setEditingProduct] = useState<string | null>(null);

//   const [orders, setOrders] = useState<Order[]>([]);
//   const [meta, setMeta] = useState<Meta>({ currentPage: 1, totalPages: 1, totalOrders: 0 });
//   const [loadingOrders, setLoadingOrders] = useState<boolean>(true);

//   // ==== PRODUITS ====
//   const fetchMyProducts = async () => {
//     if (!user?.id) return;
//     try {
//       setLoadingProducts(true);
//       const { data } = await axios.get<Product[]>(`${PRODUCTS_URL}/myProducts`);
//       setMyProducts(data || []);
//     } catch (e) {
//       console.error("Erreur produits producteur:", e);
//     } finally {
//       setLoadingProducts(false);
//     }
//   };

//   const createProduct = async (e: FormEvent) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         ...form,
//         price: Number(form.price),
//         quantity: Number(form.quantity),
//       };
//       const { data } = await axios.post<{ product: Product }>(`${PRODUCTS_URL}/create`, payload);
//       setMyProducts(prev => [...prev, data.product]);
//       setForm({ name: "", description: "", price: "", quantity: "", category: "" });
//     } catch (e) {
//       console.error("Erreur création produit:", e);
//     }
//   };

//   const updateProduct = async (id: string, partial: Partial<Product>) => {
//     try {
//       const { data } = await axios.put<{ product: Product }>(`${PRODUCTS_URL}/update/${id}`, partial);
//       setMyProducts(prev => prev.map(p => (p._id === id ? data.product : p)));
//       setEditingProduct(null);
//     } catch (e) {
//       console.error("Erreur modification produit:", e);
//     }
//   };

//   const deleteProduct = async (id: string) => {
//     if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;
//     try {
//       await axios.delete(`${PRODUCTS_URL}/delete/${id}`);
//       setMyProducts(prev => prev.filter(p => p._id !== id));
//     } catch (e) {
//       console.error("Erreur suppression produit:", e);
//     }
//   };

//   // ==== COMMANDES ====
//   const fetchOrders = async (page = 1) => {
//     try {
//       setLoadingOrders(true);
//       const { data } = await axios.get<{ orders: Order[]; currentPage: number; totalPages: number; totalOrders: number }>(
//         `${ORDERS_URL}/productOrders?page=${page}&limit=5`
//       );
//       setOrders(data.orders || []);
//       setMeta({ currentPage: data.currentPage, totalPages: data.totalPages, totalOrders: data.totalOrders });
//     } catch (e) {
//       console.error("Erreur commandes producteur:", e);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   const updateOrderStatus = async (orderId: string, status: string) => {
//     try {
//       await axios.put(`${ORDERS_URL}/status/${orderId}`, { status });
//       fetchOrders(meta.currentPage);
//     } catch (e) {
//       console.error("Erreur maj statut commande:", e);
//     }
//   };

//   useEffect(() => {
//     if (user?.id) {
//       fetchMyProducts();
//       fetchOrders(1);
//     }
//   }, [user?.id]);

//   const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   return (
//     <MainLayout>
//       <div className="p-4 md:p-6 max-w-7xl mx-auto">
//         {/* === HEADER === */}
//         <div className="mb-8">
//           <h1 className="text-2xl md:text-3xl font-bold text-green-700">Tableau de bord Producteur</h1>
//           <p className="text-gray-600 mt-2">Gérez vos produits et commandes en un seul endroit</p>
//         </div>

//         {/* === FORMULAIRE CREATION PRODUIT === */}
//         <section className="mb-12">
//           <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//             <h2 className="text-xl font-semibold text-gray-800 mb-2 md:mb-0">Mes produits</h2>
//             <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
//               {myProducts.length} produit{myProducts.length !== 1 ? "s" : ""}
//             </span>
//           </div>

//           <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-8">
//             <h3 className="font-medium text-gray-700 mb-4">Ajouter un nouveau produit</h3>
//             <form onSubmit={createProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <input type="text" name="name" placeholder="Nom du produit" value={form.name} onChange={handleFormChange} required />
//               <input type="number" name="price" placeholder="Prix" value={form.price} onChange={handleFormChange} min={0} required />
//               <input type="number" name="quantity" placeholder="Quantité" value={form.quantity} onChange={handleFormChange} min={0} required />
//               <input type="text" name="category" placeholder="Catégorie" value={form.category} onChange={handleFormChange} />
//               {/* <input type="text" name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleFormChange} /> */}
//               <textarea name="description" placeholder="Description" rows={3} value={form.description} onChange={handleFormChange} required />
//               <button type="submit" className="md:col-span-2 bg-green-600 text-white py-2 rounded-lg mt-2">Créer le produit</button>
//             </form>
//           </div>

//           {/* === LISTE DES PRODUITS === */}
//           {loadingProducts ? (
//             <div className="flex justify-center py-10">Chargement...</div>
//           ) : myProducts.length === 0 ? (
//             <div>Aucun produit</div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {myProducts.map((p) => (
//                 <div key={p._id} className="bg-white p-4 rounded-xl shadow-sm">
//                   <h3>{p.name}</h3>
//                   <p>{p.description}</p>
//                   <p>{p.price.toLocaleString()} GNF</p>
//                   <p>Stock: {p.quantity}</p>
//                   <div className="flex gap-2">
//                     <button onClick={() => setEditingProduct(p._id === editingProduct ? null : p._id)}>Modifier</button>
//                     <button onClick={() => deleteProduct(p._id)}>Supprimer</button>
//                   </div>
//                   {editingProduct === p._id && (
//                     <div className="mt-2">
//                       <input type="number" placeholder="Prix" defaultValue={p.price} onBlur={(e) => updateProduct(p._id, { price: Number(e.target.value) })} />
//                       <input type="number" placeholder="Quantité" defaultValue={p.quantity} onBlur={(e) => updateProduct(p._id, { quantity: Number(e.target.value) })} />
//                       <button onClick={() => setEditingProduct(null)}>Annuler</button>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* === COMMANDES REÇUES === */}
//         <section>
//           <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-semibold">Commandes reçues</h2>
//             <span>{meta.totalOrders} commande{meta.totalOrders !== 1 ? "s" : ""}</span>
//           </div>
//           {loadingOrders ? (
//             <div>Chargement des commandes...</div>
//           ) : orders.length === 0 ? (
//             <div>Aucune commande</div>
//           ) : (
//             orders.map((order) => (
//               <div key={order._id} className="bg-white p-4 rounded-xl shadow-sm mb-4">
//                 <p>Commande #{order._id.slice(-6).toUpperCase()}</p>
//                 <p>Client: {order.client?.pseudo || "—"}</p>
//                 <p>Statut: 
//                   <select defaultValue={order.status} onChange={(e) => updateOrderStatus(order._id, e.target.value)}>
//                     <option value="en attente">En attente</option>
//                     <option value="en cours">En cours</option>
//                     <option value="livrée">Livrée</option>
//                   </select>
//                 </p>
//                 <p>Produits:</p>
//                 <ul className="ml-4 list-disc">
//                   {order.products.map((op, idx) => (
//                     <li key={idx}>{op.product?.name || "Produit supprimé"} x {op.quantity}</li>
//                   ))}
//                 </ul>
//                 <p>Total: {order.totalAmount.toLocaleString()} GNF</p>
//               </div>
//             ))
//           )}
//         </section>
//       </div>
      
//     </MainLayout>
//   );
// }

// amelioration du design

// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import MainLayout from "../layouts/MainLayout";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// const PRODUCTS_URL = `${API_BASE}/api/products`;
// const ORDERS_URL = `${API_BASE}/api/commandes`;

// export default function DashboardProducteur() {
//   const { user } = useAuth();

//   // Produits
//   const [myProducts, setMyProducts] = useState([]);
//   const [form, setForm] = useState({ name: "", description: "", price: "", quantity: "", imageUrl: "", category: "" });
//   const [loadingProducts, setLoadingProducts] = useState(true);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [isCreating, setIsCreating] = useState(false);

//   // Commandes reçues
//   const [orders, setOrders] = useState([]);
//   const [meta, setMeta] = useState({ currentPage: 1, totalPages: 1, totalOrders: 0 });
//   const [loadingOrders, setLoadingOrders] = useState(true);

//   const fetchMyProducts = async () => {
//     try {
//       setLoadingProducts(true);
//       const { data } = await axios.get(`${PRODUCTS_URL}/myProducts`);
//       setMyProducts(data || []);
//     } catch (e) {
//       console.error("Erreur produits producteur:", e);
//     } finally {
//       setLoadingProducts(false);
//     }
//   };

//   const createProduct = async (e) => {
//     e.preventDefault();
//     try {
//       setIsCreating(true);
//       const payload = {
//         name: form.name,
//         description: form.description,
//         price: Number(form.price),
//         quantity: Number(form.quantity),
//         imageUrl: form.imageUrl || undefined,
//         category: form.category || undefined,
//       };
//       const { data } = await axios.post(`${PRODUCTS_URL}/create`, payload);
//       setMyProducts(prev => [...prev, data.product]);
//       setForm({ name: "", description: "", price: "", quantity: "", imageUrl: "", category: "" });
//     } catch (e) {
//       console.error("Erreur création produit:", e);
//     } finally {
//       setIsCreating(false);
//     }
//   };

//   const updateProduct = async (id, partial) => {
//     try {
//       const { data } = await axios.put(`${PRODUCTS_URL}/update/${id}`, partial);
//       setMyProducts(prev => prev.map(p => (p._id === id ? data.product : p)));
//       setEditingProduct(null);
//     } catch (e) {
//       console.error("Erreur modification produit:", e);
//     }
//   };

//   const deleteProduct = async (id) => {
//     if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;
    
//     try {
//       await axios.delete(`${PRODUCTS_URL}/delete/${id}`);
//       setMyProducts(prev => prev.filter(p => p._id !== id));
//     } catch (e) {
//       console.error("Erreur suppression produit:", e);
//     }
//   };

//   const fetchOrders = async (page = 1) => {
//     try {
//       setLoadingOrders(true);
//       const { data } = await axios.get(`${ORDERS_URL}/productOrders?page=${page}&limit=5`);
//       setOrders(data.orders || []);
//       setMeta({ currentPage: data.currentPage, totalPages: data.totalPages, totalOrders: data.totalOrders });
//     } catch (e) {
//       console.error("Erreur commandes producteur:", e);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   const updateOrderStatus = async (orderId, status) => {
//     try {
//       await axios.put(`${ORDERS_URL}/status/${orderId}`, { status });
//       fetchOrders(meta.currentPage);
//     } catch (e) {
//       console.error("Erreur maj statut commande:", e);
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case "livrée": return "bg-green-100 text-green-800";
//       case "validée": return "bg-blue-100 text-blue-800";
//       case "en cours": return "bg-yellow-100 text-yellow-800";
//       case "en attente": return "bg-orange-100 text-orange-800";
//       case "annulée": return "bg-red-100 text-red-800";
//       default: return "bg-gray-100 text-gray-800";
//     }
//   };

//   const formatPrice = (price) => {
//     return new Intl.NumberFormat('fr-FR').format(price) + " GNF";
//   };

//   useEffect(() => {
//     fetchMyProducts();
//     fetchOrders(1);
//   }, [user?.id]);

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           {/* En-tête */}
//           <div className="mb-8 text-center">
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
//               Tableau de bord Producteur
//             </h1>
//             <p className="text-gray-600 text-lg">
//               Bienvenue {user?.pseudo}, gérez vos produits et commandes
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             {/* ---- SECTION PRODUITS ---- */}
//             <div className="lg:col-span-2">
//               <section className="bg-white rounded-2xl shadow-lg p-6 mb-8">
//                 <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//                   <h2 className="text-xl font-semibold text-gray-800 flex items-center">
//                     <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
//                     </svg>
//                     Mes Produits
//                   </h2>
//                   <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
//                     {myProducts.length} produit{myProducts.length !== 1 ? 's' : ''}
//                   </span>
//                 </div>

//                 {/* Formulaire création */}
//                 <div className="bg-gray-50 rounded-xl p-5 mb-8">
//                   <h3 className="font-medium text-gray-700 mb-4 flex items-center">
//                     <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
//                     </svg>
//                     Ajouter un nouveau produit
//                   </h3>
//                   <form onSubmit={createProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit</label>
//                       <input
//                         className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                         placeholder="Ex: Tomates bio"
//                         value={form.name}
//                         onChange={(e) => setForm({ ...form, name: e.target.value })}
//                         required
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Prix (GNF)</label>
//                       <input
//                         className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                         placeholder="Ex: 5000"
//                         type="number"
//                         min="0"
//                         value={form.price}
//                         onChange={(e) => setForm({ ...form, price: e.target.value })}
//                         required
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Quantité</label>
//                       <input
//                         className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                         placeholder="Ex: 50"
//                         type="number"
//                         min="0"
//                         value={form.quantity}
//                         onChange={(e) => setForm({ ...form, quantity: e.target.value })}
//                         required
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
//                       <input
//                         className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                         placeholder="Ex: légumes"
//                         value={form.category}
//                         onChange={(e) => setForm({ ...form, category: e.target.value })}
//                       />
//                     </div>
                    
//                     <div className="md:col-span-2">
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
//                       <input
//                         className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                         placeholder="https://example.com/image.jpg"
//                         value={form.imageUrl}
//                         onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
//                       />
//                     </div>
                    
//                     <div className="md:col-span-2">
//                       <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//                       <textarea
//                         className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                         placeholder="Décrivez votre produit..."
//                         rows="3"
//                         value={form.description}
//                         onChange={(e) => setForm({ ...form, description: e.target.value })}
//                         required
//                       />
//                     </div>
                    
//                     <div className="md:col-span-2 flex justify-end pt-2">
//                       <button 
//                         type="submit" 
//                         disabled={isCreating}
//                         className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-xl transition flex items-center disabled:opacity-50"
//                       >
//                         {isCreating ? (
//                           <>
//                             <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
//                             Création...
//                           </>
//                         ) : (
//                           <>
//                             <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
//                             </svg>
//                             Créer le produit
//                           </>
//                         )}
//                       </button>
//                     </div>
//                   </form>
//                 </div>

//                 {/* Liste des produits */}
//                 {loadingProducts ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : myProducts.length === 0 ? (
//                   <div className="bg-gray-50 rounded-xl p-8 text-center">
//                     <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16M9 9h6m-6 4h6m-6 4h6"></path>
//                     </svg>
//                     <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun produit</h3>
//                     <p className="text-gray-500">Commencez par ajouter votre premier produit.</p>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     {myProducts.map((p) => (
//                       <div key={p._id} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden transition-transform hover:shadow-lg hover:-translate-y-1">
//                         <div className="relative">
//                           <img
//                             src={p.imageUrl || "/placeholder.jpg"}
//                             alt={p.name}
//                             className="w-full h-48 object-cover"
//                             onError={(e) => {
//                               e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23e5e7eb'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'%3E%3C/path%3E%3C/svg%3E";
//                             }}
//                           />
//                           <div className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
//                             {p.category || "Non catégorisé"}
//                           </div>
//                         </div>
                        
//                         <div className="p-4">
//                           <div className="flex justify-between items-start mb-3">
//                             <h3 className="font-semibold text-gray-800 text-lg">{p.name}</h3>
//                             <span className="font-bold text-green-700">{formatPrice(p.price)}</span>
//                           </div>
                          
//                           <p className="text-gray-600 text-sm mb-4 line-clamp-2">{p.description}</p>
                          
//                           <div className="flex items-center justify-between mb-4">
//                             <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${p.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                               <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
//                               </svg>
//                               Stock: {p.quantity}
//                             </span>
                            
//                             <div className="flex space-x-2">
//                               <button
//                                 onClick={() => setEditingProduct(p._id === editingProduct ? null : p._id)}
//                                 className="text-blue-600 hover:text-blue-800 transition p-1 rounded-lg hover:bg-blue-50"
//                                 title="Modifier"
//                               >
//                                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
//                                 </svg>
//                               </button>
//                               <button
//                                 onClick={() => deleteProduct(p._id)}
//                                 className="text-red-600 hover:text-red-800 transition p-1 rounded-lg hover:bg-red-50"
//                                 title="Supprimer"
//                               >
//                                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
//                                 </svg>
//                               </button>
//                             </div>
//                           </div>

//                           {/* Formulaire d'édition intégré */}
//                           {editingProduct === p._id && (
//                             <div className="mt-4 pt-4 border-t border-gray-200">
//                               <h4 className="font-medium text-gray-700 mb-3 flex items-center">
//                                 <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
//                                 </svg>
//                                 Modifier le produit
//                               </h4>
//                               <div className="space-y-3">
//                                 <div className="grid grid-cols-2 gap-3">
//                                   <div>
//                                     <label className="block text-xs text-gray-500 mb-1">Prix (GNF)</label>
//                                     <input
//                                       type="number"
//                                       min="0"
//                                       defaultValue={p.price}
//                                       onBlur={(e) => updateProduct(p._id, { price: Number(e.target.value) })}
//                                       className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500"
//                                     />
//                                   </div>
//                                   <div>
//                                     <label className="block text-xs text-gray-500 mb-1">Quantité</label>
//                                     <input
//                                       type="number"
//                                       min="0"
//                                       defaultValue={p.quantity}
//                                       onBlur={(e) => updateProduct(p._id, { quantity: Number(e.target.value) })}
//                                       className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500"
//                                     />
//                                   </div>
//                                 </div>
//                                 <div className="flex justify-end space-x-2">
//                                   <button
//                                     onClick={() => setEditingProduct(null)}
//                                     className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1 rounded-lg hover:bg-gray-100"
//                                   >
//                                     Annuler
//                                   </button>
//                                   <button
//                                     onClick={() => setEditingProduct(null)}
//                                     className="text-sm bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
//                                   >
//                                     Sauvegarder
//                                   </button>
//                                 </div>
//                               </div>
//                             </div>
//                           )}

//                           {/* Actions rapides */}
//                           <div className="mt-4 flex space-x-2">
//                             <button
//                               onClick={() => updateProduct(p._id, { quantity: (p.quantity || 0) + 1 })}
//                               className="flex-1 bg-green-50 text-green-700 hover:bg-green-100 text-sm font-medium py-2 px-3 rounded-lg transition flex items-center justify-center"
//                             >
//                               <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
//                               </svg>
//                               Ajouter stock
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </section>
//             </div>

//             {/* ---- SECTION COMMANDES REÇUES ---- */}
//             <div className="lg:col-span-2">
//               <section className="bg-white rounded-2xl shadow-lg p-6">
//                 <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
//                   <h2 className="text-xl font-semibold text-gray-800 flex items-center">
//                     <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                     </svg>
//                     Commandes Reçues
//                   </h2>
//                   <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
//                     {meta.totalOrders} commande{meta.totalOrders !== 1 ? 's' : ''} au total
//                   </span>
//                 </div>

//                 {loadingOrders ? (
//                   <div className="flex justify-center py-12">
//                     <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//                   </div>
//                 ) : orders.length === 0 ? (
//                   <div className="bg-gray-50 rounded-xl p-8 text-center">
//                     <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                     </svg>
//                     <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune commande</h3>
//                     <p className="text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
//                   </div>
//                 ) : (
//                   <div className="space-y-6">
//                     {orders.map((order) => (
//                       <div key={order._id} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
//                         <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
//                           <div>
//                             <p className="font-semibold text-gray-800">Commande #{order._id.slice(-6).toUpperCase()}</p>
//                             <p className="text-sm text-gray-600 mt-1">
//                               Client : {order.client?.pseudo || "—"} • {order.client?.email || "—"}
//                             </p>
//                             <p className="text-xs text-gray-500 mt-1">
//                               {new Date(order.createdAt).toLocaleDateString('fr-FR', { 
//                                 day: '2-digit', 
//                                 month: 'long', 
//                                 year: 'numeric',
//                                 hour: '2-digit',
//                                 minute: '2-digit'
//                               })}
//                             </p>
//                           </div>

//                           <div className="flex items-center gap-3">
//                             <span className="text-sm font-medium text-gray-700">Statut :</span>
//                             <select
//                               defaultValue={order.status}
//                               onChange={(e) => updateOrderStatus(order._id, e.target.value)}
//                               className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition"
//                             >
//                               <option value="en attente">En attente</option>
//                               <option value="validée">Validée</option>
//                               <option value="livrée">Livrée</option>
//                               <option value="annulée">Annulée</option>
//                             </select>
//                           </div>
//                         </div>

//                         <div className="bg-white rounded-lg p-4 mb-3">
//                           <p className="text-sm font-medium text-gray-700 mb-3 flex items-center">
//                             <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
//                             </svg>
//                             Produits commandés
//                           </p>
//                           <ul className="space-y-2">
//                             {order.products
//                               .filter(p => p.product)
//                               .map((p, i) => (
//                                 <li key={i} className="flex justify-between text-sm">
//                                   <span>{p.product.name} × {p.quantity}</span>
//                                   <span className="font-medium">{formatPrice(p.product.price * p.quantity)}</span>
//                                 </li>
//                               ))}
//                           </ul>
//                         </div>

//                         <div className="flex justify-between items-center pt-3 border-t border-gray-200">
//                           <div className="text-sm text-gray-500">
//                             {order.products.filter(p => p.product).length} article{order.products.filter(p => p.product).length > 1 ? 's' : ''}
//                           </div>
//                           <div className="text-lg font-bold text-green-700">
//                             Total : {formatPrice(order.totalAmount)}
//                           </div>
//                         </div>
//                       </div>
//                     ))}

//                     {/* Pagination */}
//                     {meta.totalPages > 1 && (
//                       <div className="flex items-center justify-center gap-3 mt-8">
//                         <button
//                           disabled={meta.currentPage <= 1}
//                           onClick={() => fetchOrders(meta.currentPage - 1)}
//                           className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//                         >
//                           <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
//                           </svg>
//                           Précédent
//                         </button>
                        
//                         <span className="text-sm text-gray-600">
//                           Page {meta.currentPage} sur {meta.totalPages}
//                         </span>
                        
//                         <button
//                           disabled={meta.currentPage >= meta.totalPages}
//                           onClick={() => fetchOrders(meta.currentPage + 1)}
//                           className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//                         >
//                           Suivant
//                           <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
//                           </svg>
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </section>
//             </div>
//           </div>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// pages/ProducerDashboard.jsx
// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import CardProduct from "../components/cardProduct/CardProduct";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// export default function ProducerDashboard() {
//   const { user, token } = useAuth();

//   const [products, setProducts] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [loadingProducts, setLoadingProducts] = useState(true);
//   const [loadingOrders, setLoadingOrders] = useState(true);

//   // --- Formulaire création produit ---
//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: "",
//     quantity: "",
//     category: "",
//     imageUrl: "",
//   });
//   const [creating, setCreating] = useState(false);

//   const categories = ["Légumes", "Fruits", "Céréales", "Produits laitiers", "Viandes"];

//   // --- Récupérer les produits ---
//   const fetchMyProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur récupération produits :", err.message);
//     } finally {
//       setLoadingProducts(false);
//     }
//   };

//   // --- Récupérer les commandes ---
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/orders/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setOrders(res.data);
//     } catch (err) {
//       console.error("Erreur récupération commandes :", err.message);
//     } finally {
//       setLoadingOrders(false);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       fetchMyProducts();
//       fetchOrders();
//     }
//   }, [user, token]);

//   // --- Création produit ---
//   const handleCreateProduct = async (e) => {
//     e.preventDefault();
//     setCreating(true);
//     try {
//       const res = await axios.post(
//         `${API_BASE}/api/products/create`,
//         {
//           ...newProduct,
//           price: parseFloat(newProduct.price),
//           quantity: parseInt(newProduct.quantity),
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );
//       setProducts([res.data.product, ...products]); // Ajout immédiat
//       setNewProduct({
//         name: "",
//         description: "",
//         price: "",
//         quantity: "",
//         category: "",
//         imageUrl: "",
//       });
//     } catch (err) {
//       console.error("Erreur création produit :", err.message);
//     } finally {
//       setCreating(false);
//     }
//   };

//   return (
//     <div className="px-6 py-10 space-y-10">
//       <h1 className="text-4xl font-bold text-gray-800">Dashboard Producteur</h1>

//       {/* --- Formulaire création produit --- */}
//       <section className="border p-6 rounded-lg shadow-sm">
//         <h2 className="text-2xl font-semibold mb-4">Créer un nouveau produit</h2>
//         <form className="flex flex-col gap-4" onSubmit={handleCreateProduct}>
//           <input
//             type="text"
//             placeholder="Nom du produit"
//             value={newProduct.name}
//             onChange={(e) =>
//               setNewProduct({ ...newProduct, name: e.target.value })
//             }
//             className="border rounded px-4 py-2"
//             required
//           />
//           <textarea
//             placeholder="Description"
//             value={newProduct.description}
//             onChange={(e) =>
//               setNewProduct({ ...newProduct, description: e.target.value })
//             }
//             className="border rounded px-4 py-2"
//             required
//           />
//           <input
//             type="number"
//             placeholder="Prix (GNF)"
//             value={newProduct.price}
//             onChange={(e) =>
//               setNewProduct({ ...newProduct, price: e.target.value })
//             }
//             className="border rounded px-4 py-2"
//             required
//           />
//           <input
//             type="number"
//             placeholder="Quantité"
//             value={newProduct.quantity}
//             onChange={(e) =>
//               setNewProduct({ ...newProduct, quantity: e.target.value })
//             }
//             className="border rounded px-4 py-2"
//             required
//           />
//           <select
//             value={newProduct.category}
//             onChange={(e) =>
//               setNewProduct({ ...newProduct, category: e.target.value })
//             }
//             className="border rounded px-4 py-2"
//             required
//           >
//             <option value="">Sélectionner une catégorie</option>
//             {categories.map((cat, idx) => (
//               <option key={idx} value={cat}>
//                 {cat}
//               </option>
//             ))}
//           </select>
//           <input
//             type="text"
//             placeholder="URL de l'image (optionnel)"
//             value={newProduct.imageUrl}
//             onChange={(e) =>
//               setNewProduct({ ...newProduct, imageUrl: e.target.value })
//             }
//             className="border rounded px-4 py-2"
//           />
//           <button
//             type="submit"
//             className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
//             disabled={creating}
//           >
//             {creating ? "Création..." : "Créer le produit"}
//           </button>
//         </form>
//       </section>

//       {/* --- Section Produits --- */}
//       <section>
//         <h2 className="text-2xl font-semibold mb-4">Mes Produits</h2>
//         {loadingProducts ? (
//           <p>Chargement des produits...</p>
//         ) : products.length === 0 ? (
//           <p className="text-gray-500">Vous n'avez pas encore créé de produit.</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {products.map((prod) => (
//               <CardProduct key={prod._id} product={prod} />
//             ))}
//           </div>
//         )}
//       </section>

//       {/* --- Section Commandes --- */}
//       <section>
//         <h2 className="text-2xl font-semibold mb-4">Commandes Reçues</h2>
//         {loadingOrders ? (
//           <p>Chargement des commandes...</p>
//         ) : orders.length === 0 ? (
//           <p className="text-gray-500">Aucune commande reçue pour le moment.</p>
//         ) : (
//           <div className="space-y-4">
//             {orders.map((order) => {
//               // --- Définir la couleur selon le statut ---
//               let statusBg = "bg-yellow-100";
//               let statusText = "text-yellow-800";
//               if (order.status === "validée") {
//                 statusBg = "bg-green-100";
//                 statusText = "text-green-800";
//               } else if (order.status === "livrée") {
//                 statusBg = "bg-blue-100";
//                 statusText = "text-blue-800";
//               }

//               return (
//                 <div
//                   key={order._id}
//                   className="border p-4 rounded-lg shadow-sm flex flex-col gap-2 relative"
//                 >
//                   {/* --- Badge statut --- */}
//                   <span
//                     className={`absolute top-2 right-2 px-2 py-1 rounded-full text-sm font-semibold ${statusBg} ${statusText}`}
//                   >
//                     {order.status}
//                   </span>

//                   <p>
//                     <strong>Client :</strong> {order.client.pseudo} ({order.client.email})
//                   </p>
//                   <p>
//                     <strong>Date :</strong>{" "}
//                     {new Date(order.createdAt).toLocaleString()}
//                   </p>

//                   <p>
//                     <strong>Produits :</strong>
//                   </p>
//                   <ul className="list-disc ml-6">
//                     {order.products
//                       .filter((p) => p.product)
//                       .map((p) => (
//                         <li key={p.product._id}>
//                           {p.product.name} - {p.quantity} x {p.product.price} GNF
//                         </li>
//                       ))}
//                   </ul>

//                   <p>
//                     <strong>Total :</strong>{" "}
//                     {order.products
//                       .filter((p) => p.product)
//                       .reduce((sum, p) => sum + p.product.price * p.quantity, 0)}{" "}
//                     GNF
//                   </p>

//                   {/* --- Dropdown pour mettre à jour le statut --- */}
//                   <div className="mt-2 flex items-center gap-2">
//                     <label className="font-semibold">Changer le statut :</label>
//                     <select
//                       value={order.status}
//                       onChange={async (e) => {
//                         const newStatus = e.target.value;
//                         try {
//                           await axios.put(
//                             `${API_BASE}/api/orders/status/${order._id}`,
//                             { status: newStatus },
//                             { headers: { Authorization: `Bearer ${token}` } }
//                           );
//                           setOrders((prev) =>
//                             prev.map((o) =>
//                               o._id === order._id ? { ...o, status: newStatus } : o
//                             )
//                           );
//                         } catch (err) {
//                           console.error("Erreur mise à jour statut :", err.message);
//                         }
//                       }}
//                       className={`border rounded px-2 py-1 font-semibold ${statusBg} ${statusText}`}
//                     >
//                       <option value="en attente">En attente</option>
//                       <option value="validée">Validée</option>
//                       <option value="livrée">Livrée</option>
//                     </select>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }



// import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
// import axios from "axios";
// import MainLayout from "../layouts/MainLayout";
// import { useAuth } from "../context/AuthContext";
// import CardProduct from "../components/cardProduct/CardProduct";

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   product: Product;
//   clientName: string;
//   status: string;
// }

// function DashboardProducteur() {
//   const { user } = useAuth() as { user: { token: string } | null };
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: "",
//     quantity: "",
//   });
//   const [editingProductId, setEditingProductId] = useState<string | null>(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   // ==================== MES PRODUITS ====================
//   const fetchMyProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${user?.token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur récupération produits :", err);
//     }
//   };

//   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
//   };

//   const handleCreateProduct = async (e: FormEvent) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(`${API_BASE}/api/products`, newProduct, {
//         headers: { Authorization: `Bearer ${user?.token}` },
//       });
//       setProducts([...products, res.data]);
//       setNewProduct({ name: "", description: "", price: "", quantity: "" });
//     } catch (err) {
//       console.error("Erreur création produit :", err);
//     }
//   };

//   const handleEditProduct = (product: Product) => {
//     setEditingProductId(product._id);
//     setNewProduct({
//       name: product.name,
//       description: product.description,
//       price: product.price.toString(),
//       quantity: product.quantity.toString(),
//     });
//   };

//   const handleUpdateProduct = async (e: FormEvent) => {
//     e.preventDefault();
//     if (!editingProductId) return;
//     try {
//       const res = await axios.put(
//         `${API_BASE}/api/products/${editingProductId}`,
//         newProduct,
//         { headers: { Authorization: `Bearer ${user?.token}` } }
//       );
//       setProducts(products.map(p => (p._id === editingProductId ? res.data : p)));
//       setEditingProductId(null);
//       setNewProduct({ name: "", description: "", price: "", quantity: "" });
//     } catch (err) {
//       console.error("Erreur mise à jour produit :", err);
//     }
//   };

//   const handleDeleteProduct = async (id: string) => {
//     try {
//       await axios.delete(`${API_BASE}/api/products/${id}`, {
//         headers: { Authorization: `Bearer ${user?.token}` },
//       });
//       setProducts(products.filter(p => p._id !== id));
//     } catch (err) {
//       console.error("Erreur suppression produit :", err);
//     }
//   };

//   // ==================== COMMANDES ====================
//   const fetchOrders = async (page = 1) => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/producer?page=${page}`, {
//         headers: { Authorization: `Bearer ${user?.token}` },
//       });
//       setOrders(res.data.orders);
//       setTotalPages(res.data.totalPages);
//       setCurrentPage(page);
//     } catch (err) {
//       console.error("Erreur récupération commandes :", err);
//     }
//   };

//   const handleStatusChange = async (orderId: string, newStatus: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/${orderId}/status`,
//         { status: newStatus },
//         { headers: { Authorization: `Bearer ${user?.token}` } }
//       );
//       setOrders(
//         orders.map(o => (o._id === orderId ? { ...o, status: newStatus } : o))
//       );
//     } catch (err) {
//       console.error("Erreur mise à jour statut :", err);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       fetchMyProducts();
//       fetchOrders();
//     }
//   }, [user]);

//   return (
//     <MainLayout>
//       <div className="p-6 space-y-8">
//         {/* ================= MES PRODUITS ================= */}
//         <section>
//           <h2 className="text-2xl font-bold mb-4">Mes Produits</h2>

//           <form
//             onSubmit={editingProductId ? handleUpdateProduct : handleCreateProduct}
//             className="mb-6 space-y-2"
//           >
//             <input
//               type="text"
//               name="name"
//               placeholder="Nom du produit"
//               value={newProduct.name}
//               onChange={handleInputChange}
//               className="border p-2 w-full"
//               required
//             />
//             <textarea
//               name="description"
//               placeholder="Description"
//               value={newProduct.description}
//               onChange={handleInputChange}
//               className="border p-2 w-full"
//               required
//             />
//             <input
//               type="number"
//               name="price"
//               placeholder="Prix"
//               value={newProduct.price}
//               onChange={handleInputChange}
//               className="border p-2 w-full"
//               required
//             />
//             <input
//               type="number"
//               name="quantity"
//               placeholder="Quantité"
//               value={newProduct.quantity}
//               onChange={handleInputChange}
//               className="border p-2 w-full"
//               required
//             />
//             <button
//               type="submit"
//               className="bg-green-500 text-white px-4 py-2 rounded"
//             >
//               {editingProductId ? "Mettre à jour" : "Créer"}
//             </button>
//             {editingProductId && (
//               <button
//                 type="button"
//                 className="bg-gray-300 text-black px-4 py-2 rounded ml-2"
//                 onClick={() => {
//                   setEditingProductId(null);
//                   setNewProduct({ name: "", description: "", price: "", quantity: "" });
//                 }}
//               >
//                 Annuler
//               </button>
//             )}
//           </form>

//           {products.length === 0 ? (
//             <p>Vous n'avez pas encore créé de produit.</p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {products.map(product => (
//                 <CardProduct
//                   key={product._id}
//                   product={product}
//                   onEdit={() => handleEditProduct(product)}
//                   onDelete={() => handleDeleteProduct(product._id)}
//                 />
//               ))}
//             </div>
//           )}
//         </section>

//         {/* ================= COMMANDES ================= */}
//         <section>
//           <h2 className="text-2xl font-bold mb-4">Commandes Reçues</h2>
//           {orders.length === 0 ? (
//             <p>Aucune commande reçue pour le moment.</p>
//           ) : (
//             <div className="space-y-4">
//               {orders.map(order => (
//                 <div
//                   key={order._id}
//                   className="border p-4 rounded flex justify-between items-center"
//                 >
//                   <div>
//                     <p><strong>Produit :</strong> {order.product.name}</p>
//                     <p><strong>Client :</strong> {order.clientName}</p>
//                     <p><strong>Statut :</strong> {order.status}</p>
//                   </div>
//                   <select
//                     value={order.status}
//                     onChange={e => handleStatusChange(order._id, e.target.value)}
//                     className="border p-2"
//                   >
//                     <option value="En attente">En attente</option>
//                     <option value="En cours">En cours</option>
//                     <option value="Livrée">Livrée</option>
//                     <option value="Annulée">Annulée</option>
//                   </select>
//                 </div>
//               ))}

//               {/* Pagination */}
//               <div className="flex justify-center gap-2 mt-4">
//                 {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
//                   <button
//                     key={page}
//                     onClick={() => fetchOrders(page)}
//                     className={`px-3 py-1 border rounded ${
//                       currentPage === page ? "bg-blue-500 text-white" : ""
//                     }`}
//                   >
//                     {page}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           )}
//         </section>
//       </div>
//     </MainLayout>
//   );
// }

// export default DashboardProducteur;

// ça fonctionne

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
// }

// interface OrderProduct {
//   product: {
//     _id: string;
//     name: string;
//     price: number;
//   } | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client: {
//     pseudo: string;
//     email: string;
//   };
//   products: OrderProduct[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// }

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const DashboardProducteur: React.FC = () => {
//   const { user, token } = useAuth();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);

//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     quantity: 0,
//     category: "",
//   });

//   // Charger les produits du producteur
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur produits:", err);
//     }
//   };

//   // Charger les commandes du producteur
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setOrders(res.data.orders);
//     } catch (err) {
//       console.error("Erreur commandes:", err);
//     }
//   };

//   // Créer un produit
//   const handleCreateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE}/api/products/create`, newProduct, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
//       fetchProducts();
//     } catch (err) {
//       console.error("Erreur création produit:", err);
//     }
//   };

//   // Mettre à jour statut d’une commande
//   const updateOrderStatus = async (id: string, status: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//     } catch (err) {
//       console.error("Erreur update statut:", err);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       setLoading(true);
//       Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
//     }
//   }, [user]);

//   if (loading) return <p className="text-center mt-10">Chargement...</p>;

//   return (
//     <div className="p-6 space-y-10">
//       <h1 className="text-3xl font-bold">Tableau de bord Producteur</h1>

//       {/* Formulaire création produit */}
//       <section className="bg-white shadow rounded-2xl p-6">
//         <h2 className="text-xl font-semibold mb-4">Créer un produit</h2>
//         <form onSubmit={handleCreateProduct} className="grid grid-cols-2 gap-4">
//           <input
//             type="text"
//             placeholder="Nom"
//             value={newProduct.name}
//             onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//             className="border rounded-lg p-2"
//             required
//           />
//           <input
//             type="text"
//             placeholder="Catégorie"
//             value={newProduct.category}
//             onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//             className="border rounded-lg p-2"
//           />
//           <input
//             type="number"
//             placeholder="Prix"
//             value={newProduct.price}
//             onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
//             className="border rounded-lg p-2"
//             required
//           />
//           <input
//             type="number"
//             placeholder="Quantité"
//             value={newProduct.quantity}
//             onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
//             className="border rounded-lg p-2"
//             required
//           />
//           <textarea
//             placeholder="Description"
//             value={newProduct.description}
//             onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
//             className="border rounded-lg p-2 col-span-2"
//             required
//           />
//           <button
//             type="submit"
//             className="col-span-2 bg-green-600 text-white rounded-lg p-2 hover:bg-green-700"
//           >
//             Ajouter produit
//           </button>
//         </form>
//       </section>

//       {/* Liste produits */}
//       <section className="bg-white shadow rounded-2xl p-6">
//         <h2 className="text-xl font-semibold mb-4">Mes produits</h2>
//         {products.length === 0 ? (
//           <p>Aucun produit créé.</p>
//         ) : (
//           <div className="grid md:grid-cols-2 gap-4">
//             {products.map((prod) => (
//               <div key={prod._id} className="border p-4 rounded-xl shadow-sm">
//                 <h3 className="font-bold">{prod.name}</h3>
//                 <p>{prod.description}</p>
//                 <p className="text-sm text-gray-600">
//                   {prod.price} GNF - {prod.quantity} dispo
//                 </p>
//                 <p className="text-xs text-gray-500">Catégorie: {prod.category}</p>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Liste commandes */}
//       <section className="bg-white shadow rounded-2xl p-6">
//         <h2 className="text-xl font-semibold mb-4">Commandes reçues</h2>
//         {orders.length === 0 ? (
//           <p>Aucune commande reçue.</p>
//         ) : (
//           <div className="space-y-4">
//             {orders.map((order) => (
//               <div key={order._id} className="border p-4 rounded-xl shadow-sm">
//                 <p>
//                   <span className="font-semibold">Client:</span> {order.client.pseudo} (
//                   {order.client.email})
//                 </p>
//                 <p>
//                   <span className="font-semibold">Total:</span> {order.totalAmount} GNF
//                 </p>
//                 <p>
//                   <span className="font-semibold">Statut:</span> {order.status}
//                 </p>
//                 <div className="mt-2 space-x-2">
//                   {["en attente", "validée", "livrée"].map((s) => (
//                     <button
//                       key={s}
//                       onClick={() => updateOrderStatus(order._id, s)}
//                       className={`px-3 py-1 rounded-lg text-sm ${
//                         order.status === s
//                           ? "bg-green-600 text-white"
//                           : "bg-gray-200 hover:bg-gray-300"
//                       }`}
//                     >
//                       {s}
//                     </button>
//                   ))}
//                 </div>
//                 <ul className="mt-2 text-sm list-disc list-inside">
//                   {order.products.map((p, idx) =>
//                     p.product ? (
//                       <li key={idx}>
//                         {p.product.name} x {p.quantity} ({p.product.price} GNF)
//                       </li>
//                     ) : null
//                   )}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default DashboardProducteur;


// amelioration du design

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
// }

// interface OrderProduct {
//   product: {
//     _id: string;
//     name: string;
//     price: number;
//   } | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client: {
//     pseudo: string;
//     email: string;
//   };
//   products: OrderProduct[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// }

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const DashboardProducteur: React.FC = () => {
//   const { user, token } = useAuth();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState("products");

//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     quantity: 0,
//     category: "",
//   });

//   // Charger les produits du producteur
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur produits:", err);
//     }
//   };

//   // Charger les commandes du producteur
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setOrders(res.data.orders);
//     } catch (err) {
//       console.error("Erreur commandes:", err);
//     }
//   };

//   // Créer un produit
//   const handleCreateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE}/api/products/create`, newProduct, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
//       fetchProducts();
//     } catch (err) {
//       console.error("Erreur création produit:", err);
//     }
//   };

//   // Mettre à jour statut d'une commande
//   const updateOrderStatus = async (id: string, status: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//     } catch (err) {
//       console.error("Erreur update statut:", err);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       setLoading(true);
//       Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
//     }
//   }, [user]);

//   if (loading) return (
//     <div className="flex justify-center items-center h-screen">
//       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-8">
//       <div className="max-w-7xl mx-auto">
//         <header className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Tableau de bord Producteur</h1>
//           <p className="text-gray-600">Gérez vos produits et commandes</p>
//         </header>

//         {/* Navigation par onglets */}
//         <div className="mb-8 border-b border-gray-200">
//           <nav className="flex space-x-8">
//             <button
//               onClick={() => setActiveTab("products")}
//               className={`py-4 px-1 font-medium text-sm ${
//                 activeTab === "products"
//                   ? "text-green-600 border-b-2 border-green-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Mes Produits
//             </button>
//             <button
//               onClick={() => setActiveTab("orders")}
//               className={`py-4 px-1 font-medium text-sm ${
//                 activeTab === "orders"
//                   ? "text-green-600 border-b-2 border-green-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Commandes
//             </button>
//             <button
//               onClick={() => setActiveTab("create")}
//               className={`py-4 px-1 font-medium text-sm ${
//                 activeTab === "create"
//                   ? "text-green-600 border-b-2 border-green-600"
//                   : "text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Ajouter un Produit
//             </button>
//           </nav>
//         </div>

//         {/* Formulaire création produit */}
//         {activeTab === "create" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <h2 className="text-xl font-semibold mb-6 text-gray-800">Créer un nouveau produit</h2>
//             <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit</label>
//                 <input
//                   type="text"
//                   placeholder="Nom"
//                   value={newProduct.name}
//                   onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   placeholder="Catégorie"
//                   value={newProduct.category}
//                   onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF)</label>
//                 <input
//                   type="number"
//                   placeholder="Prix"
//                   value={newProduct.price}
//                   onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité</label>
//                 <input
//                   type="number"
//                   placeholder="Quantité"
//                   value={newProduct.quantity}
//                   onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description</label>
//                 <textarea
//                   placeholder="Description"
//                   value={newProduct.description}
//                   onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2">
//                 <button
//                   type="submit"
//                   className="w-full bg-green-600 text-white rounded-lg p-3 hover:bg-green-700 transition duration-200 font-medium"
//                 >
//                   Ajouter le produit
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Liste produits */}
//         {activeTab === "products" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-xl font-semibold text-gray-800">Mes produits</h2>
//               <button 
//                 onClick={() => setActiveTab("create")}
//                 className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700 transition duration-200"
//               >
//                 + Nouveau produit
//               </button>
//             </div>
            
//             {products.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16" />
//                 </svg>
//                 <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun produit</h3>
//                 <p className="mt-1 text-sm text-gray-500">Commencez par créer votre premier produit.</p>
//                 <div className="mt-6">
//                   <button
//                     onClick={() => setActiveTab("create")}
//                     className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
//                   >
//                     Créer un produit
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {products.map((prod) => (
//                   <div key={prod._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
//                     <h3 className="font-bold text-lg text-gray-800 mb-2">{prod.name}</h3>
//                     <p className="text-gray-600 text-sm mb-4 line-clamp-2">{prod.description}</p>
//                     <div className="flex justify-between items-center mb-3">
//                       <span className="text-green-700 font-semibold">{prod.price.toLocaleString()} GNF</span>
//                       <span className={`px-2 py-1 rounded-full text-xs font-medium ${prod.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                         {prod.quantity > 0 ? `${prod.quantity} disponible(s)` : 'Rupture'}
//                       </span>
//                     </div>
//                     <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg">
//                       Catégorie: {prod.category || "Non spécifiée"}
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}

//         {/* Liste commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white shadow-lg rounded-xl p-6">
//             <h2 className="text-xl font-semibold mb-6 text-gray-800">Commandes reçues</h2>
//             {orders.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                 </svg>
//                 <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune commande</h3>
//                 <p className="mt-1 text-sm text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 {orders.map((order) => (
//                   <div key={order._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           Commande #{order._id.slice(-6)}
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           Client: {order.client.pseudo} ({order.client.email})
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           Date: {new Date(order.createdAt).toLocaleDateString()}
//                         </p>
//                       </div>
//                       <div className="mt-2 md:mt-0">
//                         <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
//                           Total: {order.totalAmount.toLocaleString()} GNF
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="mb-4">
//                       <div className="flex items-center mb-2">
//                         <span className="font-medium text-gray-700 mr-2">Statut:</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           order.status === "livrée" 
//                             ? "bg-green-100 text-green-800"
//                             : order.status === "validée"
//                             ? "bg-blue-100 text-blue-800"
//                             : "bg-yellow-100 text-yellow-800"
//                         }`}>
//                           {order.status}
//                         </span>
//                       </div>
                      
//                       <div className="flex flex-wrap gap-2 mt-3">
//                         {["en attente", "validée", "livrée"].map((s) => (
//                           <button
//                             key={s}
//                             onClick={() => updateOrderStatus(order._id, s)}
//                             className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 ${
//                               order.status === s
//                                 ? "bg-green-600 text-white"
//                                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                             }`}
//                           >
//                             Marquer comme {s}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
                    
//                     <div className="border-t border-gray-200 pt-4">
//                       <h4 className="font-medium text-gray-700 mb-2">Produits commandés:</h4>
//                       <ul className="space-y-2">
//                         {order.products.map((p, idx) =>
//                           p.product ? (
//                             <li key={idx} className="flex justify-between text-sm">
//                               <span>{p.product.name} x {p.quantity}</span>
//                               <span className="text-gray-600">{p.product.price.toLocaleString()} GNF/unité</span>
//                             </li>
//                           ) : null
//                         )}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DashboardProducteur;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
// }

// interface OrderProduct {
//   product: {
//     _id: string;
//     name: string;
//     price: number;
//   } | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client: {
//     pseudo: string;
//     email: string;
//   };
//   products: OrderProduct[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// }

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const DashboardProducteur: React.FC = () => {
//   const { user, token } = useAuth();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);

//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     quantity: 0,
//     category: "",
//   });

//   const [editingProduct, setEditingProduct] = useState<Product | null>(null);

//   // 🔹 Charger les produits du producteur
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur produits:", err);
//     }
//   };

//   // 🔹 Charger les commandes du producteur
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setOrders(res.data.orders);
//     } catch (err) {
//       console.error("Erreur commandes:", err);
//     }
//   };

//   // 🔹 Créer un produit
//   const handleCreateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE}/api/products/create`, newProduct, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
//       fetchProducts();
//     } catch (err) {
//       console.error("Erreur création produit:", err);
//     }
//   };

//   // 🔹 Préparer modification produit
//   const handleEditProduct = (prod: Product) => {
//     setEditingProduct(prod);
//   };

//   // 🔹 Sauvegarder modification produit
//   const handleUpdateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!editingProduct) return;

//     try {
//       await axios.put(
//         `${API_BASE}/api/products/update/${editingProduct._id}`,
//         editingProduct,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setEditingProduct(null);
//       fetchProducts();
//     } catch (err) {
//       console.error("Erreur modification produit:", err);
//     }
//   };

//   // 🔹 Supprimer produit
//   const handleDeleteProduct = async (id: string) => {
//     if (!confirm("Voulez-vous vraiment supprimer ce produit ?")) return;

//     try {
//       await axios.delete(`${API_BASE}/api/products/delete/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchProducts();
//     } catch (err) {
//       console.error("Erreur suppression produit:", err);
//     }
//   };

//   // 🔹 Mettre à jour statut commande
//   const updateOrderStatus = async (id: string, status: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//     } catch (err) {
//       console.error("Erreur update statut:", err);
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       setLoading(true);
//       Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
//     }
//   }, [user]);

//   if (loading) return <p className="text-center mt-10">Chargement...</p>;

//   return (
//     <div className="p-6 space-y-10">
//       <h1 className="text-3xl font-bold">Tableau de bord Producteur</h1>

//       {/* Formulaire création produit */}
//       <section className="bg-white shadow rounded-2xl p-6">
//         <h2 className="text-xl font-semibold mb-4">Créer un produit</h2>
//         <form onSubmit={handleCreateProduct} className="grid grid-cols-2 gap-4">
//           <input
//             type="text"
//             placeholder="Nom"
//             value={newProduct.name}
//             onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//             className="border rounded-lg p-2"
//             required
//           />
//           <input
//             type="text"
//             placeholder="Catégorie"
//             value={newProduct.category}
//             onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//             className="border rounded-lg p-2"
//           />
//           <input
//             type="number"
//             placeholder="Prix"
//             value={newProduct.price}
//             onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
//             className="border rounded-lg p-2"
//             required
//           />
//           <input
//             type="number"
//             placeholder="Quantité"
//             value={newProduct.quantity}
//             onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
//             className="border rounded-lg p-2"
//             required
//           />
//           <textarea
//             placeholder="Description"
//             value={newProduct.description}
//             onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
//             className="border rounded-lg p-2 col-span-2"
//             required
//           />
//           <button
//             type="submit"
//             className="col-span-2 bg-green-600 text-white rounded-lg p-2 hover:bg-green-700"
//           >
//             Ajouter produit
//           </button>
//         </form>
//       </section>

//       {/* Formulaire modification produit */}
//       {editingProduct && (
//         <section className="bg-yellow-50 shadow rounded-2xl p-6">
//           <h2 className="text-xl font-semibold mb-4">Modifier produit</h2>
//           <form onSubmit={handleUpdateProduct} className="grid grid-cols-2 gap-4">
//             <input
//               type="text"
//               value={editingProduct.name}
//               onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
//               className="border rounded-lg p-2"
//               required
//             />
//             <input
//               type="text"
//               value={editingProduct.category}
//               onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
//               className="border rounded-lg p-2"
//             />
//             <input
//               type="number"
//               value={editingProduct.price}
//               onChange={(e) =>
//                 setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
//               }
//               className="border rounded-lg p-2"
//               required
//             />
//             <input
//               type="number"
//               value={editingProduct.quantity}
//               onChange={(e) =>
//                 setEditingProduct({ ...editingProduct, quantity: Number(e.target.value) })
//               }
//               className="border rounded-lg p-2"
//               required
//             />
//             <textarea
//               value={editingProduct.description}
//               onChange={(e) =>
//                 setEditingProduct({ ...editingProduct, description: e.target.value })
//               }
//               className="border rounded-lg p-2 col-span-2"
//               required
//             />
//             <div className="col-span-2 flex justify-between">
//               <button
//                 type="submit"
//                 className="bg-yellow-600 text-white rounded-lg p-2 hover:bg-yellow-700"
//               >
//                 Sauvegarder
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setEditingProduct(null)}
//                 className="bg-gray-400 text-white rounded-lg p-2 hover:bg-gray-500"
//               >
//                 Annuler
//               </button>
//             </div>
//           </form>
//         </section>
//       )}

//       {/* Liste produits */}
//       <section className="bg-white shadow rounded-2xl p-6">
//         <h2 className="text-xl font-semibold mb-4">Mes produits</h2>
//         {products.length === 0 ? (
//           <p>Aucun produit créé.</p>
//         ) : (
//           <div className="grid md:grid-cols-2 gap-4">
//             {products.map((prod) => (
//               <div key={prod._id} className="border p-4 rounded-xl shadow-sm">
//                 <h3 className="font-bold">{prod.name}</h3>
//                 <p>{prod.description}</p>
//                 <p className="text-sm text-gray-600">
//                   {prod.price} GNF - {prod.quantity} dispo
//                 </p>
//                 <p className="text-xs text-gray-500">Catégorie: {prod.category}</p>
//                 <div className="mt-2 flex gap-2">
//                   <button
//                     onClick={() => handleEditProduct(prod)}
//                     className="px-3 py-1 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 text-sm"
//                   >
//                     Modifier
//                   </button>
//                   <button
//                     onClick={() => handleDeleteProduct(prod._id)}
//                     className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm"
//                   >
//                     Supprimer
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Liste commandes */}
//       <section className="bg-white shadow rounded-2xl p-6">
//         <h2 className="text-xl font-semibold mb-4">Commandes reçues</h2>
//         {orders.length === 0 ? (
//           <p>Aucune commande reçue.</p>
//         ) : (
//           <div className="space-y-4">
//             {orders.map((order) => (
//               <div key={order._id} className="border p-4 rounded-xl shadow-sm">
//                 <p>
//                   <span className="font-semibold">Client:</span> {order.client.pseudo} (
//                   {order.client.email})
//                 </p>
//                 <p>
//                   <span className="font-semibold">Total:</span> {order.totalAmount} GNF
//                 </p>
//                 <p>
//                   <span className="font-semibold">Statut:</span> {order.status}
//                 </p>
//                 <div className="mt-2 space-x-2">
//                   {["en attente", "validée", "livrée"].map((s) => (
//                     <button
//                       key={s}
//                       onClick={() => updateOrderStatus(order._id, s)}
//                       className={`px-3 py-1 rounded-lg text-sm ${
//                         order.status === s
//                           ? "bg-green-600 text-white"
//                           : "bg-gray-200 hover:bg-gray-300"
//                       }`}
//                     >
//                       {s}
//                     </button>
//                   ))}
//                 </div>
//                 <ul className="mt-2 text-sm list-disc list-inside">
//                   {order.products.map((p, idx) =>
//                     p.product ? (
//                       <li key={idx}>
//                         {p.product.name} x {p.quantity} ({p.product.price} GNF)
//                       </li>
//                     ) : null
//                   )}
//                 </ul>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default DashboardProducteur;


//  amelioration du design avec tailwindcss

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
// }

// interface OrderProduct {
//   product: {
//     _id: string;
//     name: string;
//     price: number;
//   } | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client: {
//     pseudo: string;
//     email: string;
//   };
//   products: OrderProduct[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// }

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const DashboardProducteur: React.FC = () => {
//   const { user, token } = useAuth();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState("products");
//   const [notification, setNotification] = useState<{type: string, message: string} | null>(null);

//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     quantity: 0,
//     category: "",
//   });

//   const [editingProduct, setEditingProduct] = useState<Product | null>(null);

//   // Afficher une notification temporaire
//   const showNotification = (type: string, message: string) => {
//     setNotification({ type, message });
//     setTimeout(() => setNotification(null), 3000);
//   };

//   // 🔹 Charger les produits du producteur
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur produits:", err);
//       showNotification("error", "Erreur lors du chargement des produits");
//     }
//   };

//   // 🔹 Charger les commandes du producteur
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setOrders(res.data.orders);
//     } catch (err) {
//       console.error("Erreur commandes:", err);
//       showNotification("error", "Erreur lors du chargement des commandes");
//     }
//   };

//   // 🔹 Créer un produit
//   const handleCreateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE}/api/products/create`, newProduct, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
//       fetchProducts();
//       showNotification("success", "Produit créé avec succès");
//     } catch (err) {
//       console.error("Erreur création produit:", err);
//       showNotification("error", "Erreur lors de la création du produit");
//     }
//   };

//   // 🔹 Préparer modification produit
//   const handleEditProduct = (prod: Product) => {
//     setEditingProduct(prod);
//     setActiveTab("edit");
//   };

//   // 🔹 Sauvegarder modification produit
//   const handleUpdateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!editingProduct) return;

//     try {
//       await axios.put(
//         `${API_BASE}/api/products/update/${editingProduct._id}`,
//         editingProduct,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setEditingProduct(null);
//       setActiveTab("products");
//       fetchProducts();
//       showNotification("success", "Produit modifié avec succès");
//     } catch (err) {
//       console.error("Erreur modification produit:", err);
//       showNotification("error", "Erreur lors de la modification du produit");
//     }
//   };

//   // 🔹 Supprimer produit
//   const handleDeleteProduct = async (id: string) => {
//     if (!confirm("Voulez-vous vraiment supprimer ce produit ?")) return;

//     try {
//       await axios.delete(`${API_BASE}/api/products/delete/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchProducts();
//       showNotification("success", "Produit supprimé avec succès");
//     } catch (err) {
//       console.error("Erreur suppression produit:", err);
//       showNotification("error", "Erreur lors de la suppression du produit");
//     }
//   };

//   // 🔹 Mettre à jour statut commande
//   const updateOrderStatus = async (id: string, status: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//       showNotification("success", "Statut de commande mis à jour");
//     } catch (err) {
//       console.error("Erreur update statut:", err);
//       showNotification("error", "Erreur lors de la mise à jour du statut");
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       setLoading(true);
//       Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
//     }
//   }, [user]);

//   if (loading) return (
//     <div className="flex justify-center items-center h-screen bg-gray-50">
//       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       {/* Notification */}
//       {notification && (
//         <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white ${
//           notification.type === "success" ? "bg-green-600" : "bg-red-600"
//         }`}>
//           {notification.message}
//         </div>
//       )}

//       <div className="max-w-7xl mx-auto">
//         <header className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Tableau de bord Producteur</h1>
//           <p className="text-gray-600">Gérez vos produits et commandes en un seul endroit</p>
//         </header>

//         {/* Navigation par onglets */}
//         <div className="mb-8 bg-white rounded-xl shadow-sm p-1">
//           <nav className="flex flex-wrap gap-2">
//             <button
//               onClick={() => setActiveTab("products")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "products"
//                   ? "bg-green-100 text-green-700 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Mes Produits
//             </button>
//             <button
//               onClick={() => setActiveTab("orders")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "orders"
//                   ? "bg-green-100 text-green-700 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Commandes
//             </button>
//             <button
//               onClick={() => setActiveTab("create")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "create"
//                   ? "bg-green-100 text-green-700 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               + Nouveau Produit
//             </button>
//             {editingProduct && (
//               <button
//                 onClick={() => setActiveTab("edit")}
//                 className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                   activeTab === "edit"
//                     ? "bg-yellow-100 text-yellow-700 shadow-sm"
//                     : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 Modifier Produit
//               </button>
//             )}
//           </nav>
//         </div>

//         {/* Formulaire création produit */}
//         {activeTab === "create" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <div className="flex items-center mb-6">
//               <div className="bg-green-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//               </div>
//               <h2 className="text-xl font-semibold text-gray-800">Créer un nouveau produit</h2>
//             </div>
            
//             <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
//                 <input
//                   type="text"
//                   placeholder="Nom du produit"
//                   value={newProduct.name}
//                   onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   placeholder="Ex: Légumes, Fruits, etc."
//                   value={newProduct.category}
//                   onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
//                 <input
//                   type="number"
//                   placeholder="0"
//                   min="0"
//                   value={newProduct.price}
//                   onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité *</label>
//                 <input
//                   type="number"
//                   placeholder="0"
//                   min="0"
//                   value={newProduct.quantity}
//                   onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description *</label>
//                 <textarea
//                   placeholder="Décrivez votre produit en détail..."
//                   value={newProduct.description}
//                   onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setActiveTab("products")}
//                   className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   Créer le produit
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Formulaire modification produit */}
//         {activeTab === "edit" && editingProduct && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8 border-l-4 border-yellow-500">
//             <div className="flex items-center mb-6">
//               <div className="bg-yellow-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                 </svg>
//               </div>
//               <h2 className="text-xl font-semibold text-gray-800">Modifier le produit</h2>
//             </div>
            
//             <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
//                 <input
//                   type="text"
//                   value={editingProduct.name}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   value={editingProduct.category}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={editingProduct.price}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité *</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={editingProduct.quantity}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description *</label>
//                 <textarea
//                   value={editingProduct.description}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setEditingProduct(null);
//                     setActiveTab("products");
//                   }}
//                   className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   Sauvegarder
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Liste produits */}
//         {activeTab === "products" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4 md:mb-0">Mes produits</h2>
//               <div className="flex space-x-3">
//                 <button 
//                   onClick={() => setActiveTab("create")}
//                   className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700 transition-colors flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                   </svg>
//                   Nouveau produit
//                 </button>
//               </div>
//             </div>
            
//             {products.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun produit</h3>
//                 <p className="mt-2 text-sm text-gray-500">Commencez par créer votre premier produit.</p>
//                 <div className="mt-6">
//                   <button
//                     onClick={() => setActiveTab("create")}
//                     className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
//                   >
//                     Créer un produit
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {products.map((prod) => (
//                   <div key={prod._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
//                     <div className="flex-grow">
//                       <h3 className="font-bold text-lg text-gray-800 mb-2">{prod.name}</h3>
//                       <p className="text-gray-600 text-sm mb-4 line-clamp-2">{prod.description}</p>
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-green-700 font-semibold">{prod.price.toLocaleString()} GNF</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${prod.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                           {prod.quantity > 0 ? `${prod.quantity} disponible(s)` : 'Rupture'}
//                         </span>
//                       </div>
//                       <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg mb-4">
//                         Catégorie: {prod.category || "Non spécifiée"}
//                       </div>
//                     </div>
//                     <div className="flex justify-between pt-4 border-t border-gray-100">
//                       <button
//                         onClick={() => handleEditProduct(prod)}
//                         className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors text-sm flex items-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                         Modifier
//                       </button>
//                       <button
//                         onClick={() => handleDeleteProduct(prod._id)}
//                         className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm flex items-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                         Supprimer
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}

//         {/* Liste commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white shadow-lg rounded-xl p-6">
//             <h2 className="text-xl font-semibold mb-6 text-gray-800">Commandes reçues</h2>
//             {orders.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-900">Aucune commande</h3>
//                 <p className="mt-2 text-sm text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 {orders.map((order) => (
//                   <div key={order._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           Commande #{order._id.slice(-6).toUpperCase()}
//                         </p>
//                         <p className="text-sm text-gray-600 mt-1">
//                           Client: <span className="font-medium">{order.client.pseudo}</span> ({order.client.email})
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           Date: {new Date(order.createdAt).toLocaleDateString('fr-FR')}
//                         </p>
//                       </div>
//                       <div className="mt-2 md:mt-0">
//                         <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
//                           Total: {order.totalAmount.toLocaleString()} GNF
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="mb-4">
//                       <div className="flex items-center mb-2">
//                         <span className="font-medium text-gray-700 mr-2">Statut:</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           order.status === "livrée" 
//                             ? "bg-green-100 text-green-800"
//                             : order.status === "validée"
//                             ? "bg-blue-100 text-blue-800"
//                             : "bg-yellow-100 text-yellow-800"
//                         }`}>
//                           {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
//                         </span>
//                       </div>
                      
//                       <div className="flex flex-wrap gap-2 mt-3">
//                         {["en attente", "validée", "livrée"].map((s) => (
//                           <button
//                             key={s}
//                             onClick={() => updateOrderStatus(order._id, s)}
//                             className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 flex items-center ${
//                               order.status === s
//                                 ? "bg-green-600 text-white"
//                                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                             }`}
//                           >
//                             {order.status === s && (
//                               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                               </svg>
//                             )}
//                             Marquer comme {s}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
                    
//                     <div className="border-t border-gray-200 pt-4">
//                       <h4 className="font-medium text-gray-700 mb-2">Produits commandés:</h4>
//                       <ul className="space-y-2">
//                         {order.products.map((p, idx) =>
//                           p.product ? (
//                             <li key={idx} className="flex justify-between text-sm bg-gray-50 p-2 rounded-lg">
//                               <span className="font-medium">{p.product.name} x {p.quantity}</span>
//                               <span className="text-gray-600">{p.product.price.toLocaleString()} GNF/unité</span>
//                             </li>
//                           ) : null
//                         )}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DashboardProducteur;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import MainLayout from "../layouts/MainLayout";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
// }

// interface OrderProduct {
//   product: {
//     _id: string;
//     name: string;
//     price: number;
//   } | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client: {
//     pseudo: string;
//     email: string;
//   };
//   products: OrderProduct[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// }

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const DashboardProducteur: React.FC = () => {
//   const { user, token } = useAuth();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState("products");
//   const [notification, setNotification] = useState<{type: string, message: string} | null>(null);
//   const [deleteConfirm, setDeleteConfirm] = useState<{show: boolean, productId: string | null, productName: string}>({
//     show: false,
//     productId: null,
//     productName: ""
//   });

//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     quantity: 0,
//     category: "",
//   });

//   const [editingProduct, setEditingProduct] = useState<Product | null>(null);

//   // Afficher une notification temporaire
//   const showNotification = (type: string, message: string) => {
//     setNotification({ type, message });
//     setTimeout(() => setNotification(null), 3000);
//   };

//   // 🔹 Charger les produits du producteur
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur produits:", err);
//       showNotification("error", "Erreur lors du chargement des produits");
//     }
//   };

//   // 🔹 Charger les commandes du producteur
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       console.log("Fetched Orders:", res.data);
//       setOrders(res.data.orders);
//     } catch (err) {
//       console.error("Erreur commandes:", err);
//       showNotification("error", "Erreur lors du chargement des commandes");
//     }
//   };

//   console.log("Orders:", orders);
//   // 🔹 Créer un produit
//   const handleCreateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE}/api/products/create`, newProduct, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
//       fetchProducts();
//       showNotification("success", "Produit créé avec succès");
//     } catch (err) {
//       console.error("Erreur création produit:", err);
//       showNotification("error", "Erreur lors de la création du produit");
//     }
//   };

//   // 🔹 Préparer modification produit
//   const handleEditProduct = (prod: Product) => {
//     setEditingProduct(prod);
//     setActiveTab("edit");
//   };

//   // 🔹 Sauvegarder modification produit
//   const handleUpdateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!editingProduct) return;

//     try {
//       await axios.put(
//         `${API_BASE}/api/products/update/${editingProduct._id}`,
//         editingProduct,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setEditingProduct(null);
//       setActiveTab("products");
//       fetchProducts();
//       showNotification("success", "Produit modifié avec succès");
//     } catch (err) {
//       console.error("Erreur modification produit:", err);
//       showNotification("error", "Erreur lors de la modification du produit");
//     }
//   };

//   // 🔹 Afficher message de confirmation de suppression
//   const showDeleteConfirm = (productId: string, productName: string) => {
//     setDeleteConfirm({
//       show: true,
//       productId,
//       productName
//     });
//   };

//   // 🔹 Annuler la suppression
//   const cancelDelete = () => {
//     setDeleteConfirm({
//       show: false,
//       productId: null,
//       productName: ""
//     });
//   };

//   // 🔹 Confirmer suppression produit
//   const confirmDelete = async () => {
//     if (!deleteConfirm.productId) return;

//     try {
//       await axios.delete(`${API_BASE}/api/products/delete/${deleteConfirm.productId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchProducts();
//       showNotification("success", "Produit supprimé avec succès");
//       setDeleteConfirm({
//         show: false,
//         productId: null,
//         productName: ""
//       });
//     } catch (err) {
//       console.error("Erreur suppression produit:", err);
//       showNotification("error", "Erreur lors de la suppression du produit");
//     }
//   };

//   // 🔹 Mettre à jour statut commande
//   const updateOrderStatus = async (id: string, status: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//       showNotification("success", "Statut de commande mis à jour");
//     } catch (err) {
//       console.error("Erreur update statut:", err);
//       showNotification("error", "Erreur lors de la mise à jour du statut");
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       setLoading(true);
//       Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
//     }
//   }, [user]);

//   if (loading) return (
//     <div className="flex justify-center items-center h-screen bg-gray-50">
//       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//     </div>
//   );

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       {/* Notification */}
//       {notification && (
//         <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white ${
//           notification.type === "success" ? "bg-green-600" : "bg-red-600"
//         }`}>
//           {notification.message}
//         </div>
//       )}

//       {/* Message de confirmation de suppression */}
//       {deleteConfirm.show && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
//             <h3 className="text-lg font-semibold text-gray-800 mb-2">Confirmer la suppression</h3>
//             <p className="text-gray-600 mb-4">
//               Êtes-vous sûr de vouloir supprimer le produit "{deleteConfirm.productName}" ? Cette action est irréversible.
//             </p>
//             <div className="flex justify-end space-x-3">
//               <button
//                 onClick={cancelDelete}
//                 className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
//               >
//                 Annuler
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
//               >
//                 Supprimer
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="max-w-7xl mx-auto">
//         <header className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Tableau de bord Producteur</h1>
//           <p className="text-gray-600">Gérez vos produits et commandes en un seul endroit</p>
//         </header>

//         {/* Navigation par onglets */}
//         <div className="mb-8 bg-white rounded-xl shadow-sm p-1">
//           <nav className="flex flex-wrap gap-2">
//             <button
//               onClick={() => setActiveTab("products")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "products"
//                   ? "bg-green-100 text-green-700 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Mes Produits
//             </button>
//             <button
//               onClick={() => setActiveTab("orders")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "orders"
//                   ? "bg-green-100 text-green-700 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               Commandes
//             </button>
//             <button
//               onClick={() => setActiveTab("create")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "create"
//                   ? "bg-green-100 text-green-700 shadow-sm"
//                   : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               + Nouveau Produit
//             </button>
//             {editingProduct && (
//               <button
//                 onClick={() => setActiveTab("edit")}
//                 className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                   activeTab === "edit"
//                     ? "bg-yellow-100 text-yellow-700 shadow-sm"
//                     : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 Modifier Produit
//               </button>
//             )}
//           </nav>
//         </div>

//         {/* Formulaire création produit */}
//         {activeTab === "create" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <div className="flex items-center mb-6">
//               <div className="bg-green-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//               </div>
//               <h2 className="text-xl font-semibold text-gray-800">Créer un nouveau produit</h2>
//             </div>
            
//             <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
//                 <input
//                   type="text"
//                   placeholder="Nom du produit"
//                   value={newProduct.name}
//                   onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   placeholder="Ex: Légumes, Fruits, etc."
//                   value={newProduct.category}
//                   onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
//                 <input
//                   type="number"
//                   placeholder="0"
//                   min="0"
//                   value={newProduct.price}
//                   onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité *</label>
//                 <input
//                   type="number"
//                   placeholder="0"
//                   min="0"
//                   value={newProduct.quantity}
//                   onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description *</label>
//                 <textarea
//                   placeholder="Décrivez votre produit en détail..."
//                   value={newProduct.description}
//                   onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setActiveTab("products")}
//                   className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   Créer le produit
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Formulaire modification produit */}
//         {activeTab === "edit" && editingProduct && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8 border-l-4 border-yellow-500">
//             <div className="flex items-center mb-6">
//               <div className="bg-yellow-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                 </svg>
//               </div>
//               <h2 className="text-xl font-semibold text-gray-800">Modifier le produit</h2>
//             </div>
            
//             <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
//                 <input
//                   type="text"
//                   value={editingProduct.name}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   value={editingProduct.category}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={editingProduct.price}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité *</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={editingProduct.quantity}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description *</label>
//                 <textarea
//                   value={editingProduct.description}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-colors"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setEditingProduct(null);
//                     setActiveTab("products");
//                   }}
//                   className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   Sauvegarder
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Liste produits */}
//         {activeTab === "products" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4 md:mb-0">Mes produits</h2>
//               <div className="flex space-x-3">
//                 <button 
//                   onClick={() => setActiveTab("create")}
//                   className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700 transition-colors flex items-center"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                   </svg>
//                   Nouveau produit
//                 </button>
//               </div>
//             </div>
            
//             {products.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun produit</h3>
//                 <p className="mt-2 text-sm text-gray-500">Commencez par créer votre premier produit.</p>
//                 <div className="mt-6">
//                   <button
//                     onClick={() => setActiveTab("create")}
//                     className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
//                   >
//                     Créer un produit
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {products.map((prod) => (
//                   <div key={prod._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
//                     <div className="flex-grow">
//                       <h3 className="font-bold text-lg text-gray-800 mb-2">{prod.name}</h3>
//                       <p className="text-gray-600 text-sm mb-4 line-clamp-2">{prod.description}</p>
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-green-700 font-semibold">{prod.price.toLocaleString()} GNF</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${prod.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                           {prod.quantity > 0 ? `${prod.quantity} disponible(s)` : 'Rupture'}
//                         </span>
//                       </div>
//                       <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg mb-4">
//                         Catégorie: {prod.category || "Non spécifiée"}
//                       </div>
//                     </div>
//                     <div className="flex justify-between pt-4 border-t border-gray-100">
//                       <button
//                         onClick={() => handleEditProduct(prod)}
//                         className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors text-sm flex items-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H极a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 极 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                         Modifier
//                       </button>
//                       <button
//                         onClick={() => showDeleteConfirm(prod._id, prod.name)}
//                         className="px-3极-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm flex items-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                         Supprimer
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}

//         {/* Liste commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white shadow-lg rounded-xl p-6">
//             <h2 className="text-xl font-semibold mb-6 text-gray-800">Commandes reçues</h2>
//             {orders.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="极 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-900">Aucune commande</h3>
//                 <p className="mt-2 text-sm text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 {orders.map((order) => (
//                   <div key={order._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           Commande #{order._id.slice(-6).toUpperCase()}
//                         </p>
//                         <p className="text-sm text-gray-600 mt-1">
//                           Client: <span className="font-medium">{order?.client?.pseudo}</span> ({order?.client?.email})
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           Date: {new Date(order.createdAt).toLocaleDateString('fr-FR')}
//                         </p>
//                       </div>
//                       <div className="mt-2 md:mt-0">
//                         <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
//                           Total: {order.totalAmount.toLocaleString()} GNF
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="mb-4">
//                       <div className="flex items-center mb-2">
//                         <span className="font-medium text-gray-700 mr-2">Statut:</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           order.status === "livrée" 
//                             ? "bg-green-100 text-green-800"
//                             : order.status === "validée"
//                             ? "bg-blue-100 text-blue-800"
//                             : "bg-yellow-100 text-yellow-800"
//                         }`}>
//                           {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
//                         </span>
//                       </div>
                      
//                       <div className="flex flex-wrap gap-2 mt-3">
//                         {["en attente", "validée", "livrée"].map((s) => (
//                           <button
//                             key={s}
//                             onClick={() => updateOrderStatus(order._id, s)}
//                             className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 flex items-center ${
//                               order.status === s
//                                 ? "bg-green-600 text-white"
//                                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                             }`}
//                           >
//                             {order.status === s && (
//                               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                               </svg>
//                             )}
//                             Marquer comme {s}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
                    
//                     <div className="border-t border-gray-200 pt-4">
//                       <h4 className="font-medium text-gray-700 mb-2">Produits commandés:</h4>
//                       <ul className="space-y-2">
//                         {order.products.map((p, idx) =>
//                           p.product ? (
//                             <li key={idx} className="flex justify-between text-sm bg-gray-50 p-2 rounded-lg">
//                               <span className="font-medium">{p.product.name} x {p.quantity}</span>
//                               <span className="text-gray-600">{p.product.price.toLocaleString()} GNF/unité</span>
//                             </li>
//                           ) : null
//                         )}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}
//       </div>
//     </div>
//     </MainLayout>
//   );
// };

// export default DashboardProducteur;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";
// import MainLayout from "../layouts/MainLayout";

// interface Product {
//   _id: string;
//   name: string;
//   description: string;
//   price: number;
//   quantity: number;
//   category: string;
// }

// interface OrderProduct {
//   product: {
//     _id: string;
//     name: string;
//     price: number;
//   } | null;
//   quantity: number;
// }

// interface Order {
//   _id: string;
//   client: {
//     pseudo: string;
//     email: string;
//   };
//   products: OrderProduct[];
//   totalAmount: number;
//   status: string;
//   createdAt: string;
// }

// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

// const DashboardProducteur: React.FC = () => {
//   const { user, token } = useAuth();
//   const [products, setProducts] = useState<Product[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState("products");
//   const [notification, setNotification] = useState<{type: string, message: string} | null>(null);
//   const [deleteConfirm, setDeleteConfirm] = useState<{show: boolean, productId: string | null, productName: string}>({
//     show: false,
//     productId: null,
//     productName: ""
//   });

//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     description: "",
//     price: 0,
//     quantity: 0,
//     category: "",
//   });

//   const [editingProduct, setEditingProduct] = useState<Product | null>(null);

//   // Afficher une notification temporaire
//   const showNotification = (type: string, message: string) => {
//     setNotification({ type, message });
//     setTimeout(() => setNotification(null), 3000);
//   };

//   // 🔹 Charger les produits du producteur
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Erreur produits:", err);
//       showNotification("error", "Erreur lors du chargement des produits");
//     }
//   };

//   // 🔹 Charger les commandes du producteur
//   const fetchOrders = async () => {
//     try {
//       const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setOrders(res.data.orders);
//     } catch (err) {
//       console.error("Erreur commandes:", err);
//       showNotification("error", "Erreur lors du chargement des commandes");
//     }
//   };

//   // 🔹 Créer un produit
//   const handleCreateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE}/api/products/create`, newProduct, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
//       fetchProducts();
//       showNotification("success", "Produit créé avec succès");
//       setActiveTab("products");
//     } catch (err) {
//       console.error("Erreur création produit:", err);
//       showNotification("error", "Erreur lors de la création du produit");
//     }
//   };

//   // 🔹 Préparer modification produit
//   const handleEditProduct = (prod: Product) => {
//     setEditingProduct(prod);
//     setActiveTab("edit");
//   };

//   // 🔹 Sauvegarder modification produit
//   const handleUpdateProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!editingProduct) return;

//     try {
//       await axios.put(
//         `${API_BASE}/api/products/update/${editingProduct._id}`,
//         editingProduct,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setEditingProduct(null);
//       setActiveTab("products");
//       fetchProducts();
//       showNotification("success", "Produit modifié avec succès");
//     } catch (err) {
//       console.error("Erreur modification produit:", err);
//       showNotification("error", "Erreur lors de la modification du produit");
//     }
//   };

//   // 🔹 Afficher message de confirmation de suppression
//   const showDeleteConfirm = (productId: string, productName: string) => {
//     setDeleteConfirm({
//       show: true,
//       productId,
//       productName
//     });
//   };

//   // 🔹 Annuler la suppression
//   const cancelDelete = () => {
//     setDeleteConfirm({
//       show: false,
//       productId: null,
//       productName: ""
//     });
//   };

//   // 🔹 Confirmer suppression produit
//   const confirmDelete = async () => {
//     if (!deleteConfirm.productId) return;

//     try {
//       await axios.delete(`${API_BASE}/api/products/delete/${deleteConfirm.productId}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       fetchProducts();
//       showNotification("success", "Produit supprimé avec succès");
//       setDeleteConfirm({
//         show: false,
//         productId: null,
//         productName: ""
//       });
//     } catch (err) {
//       console.error("Erreur suppression produit:", err);
//       showNotification("error", "Erreur lors de la suppression du produit");
//     }
//   };

//   // 🔹 Mettre à jour statut commande
//   const updateOrderStatus = async (id: string, status: string) => {
//     try {
//       await axios.put(
//         `${API_BASE}/api/commandes/status/${id}`,
//         { status },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchOrders();
//       showNotification("success", "Statut de commande mis à jour");
//     } catch (err) {
//       console.error("Erreur update statut:", err);
//       showNotification("error", "Erreur lors de la mise à jour du statut");
//     }
//   };

//   useEffect(() => {
//     if (user) {
//       setLoading(true);
//       Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
//     }
//   }, [user]);

//   if (loading) return (
//     <div className="flex justify-center items-center h-screen bg-gray-50">
//       <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//     </div>
//   );

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-green-50 p-4 md:p-6">
//       {/* Notification */}
//       {notification && (
//         <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white ${
//           notification.type === "success" ? "bg-green-600" : "bg-red-600"
//         }`}>
//           {notification.message}
//         </div>
//       )}

//       {/* Message de confirmation de suppression */}
//       {deleteConfirm.show && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
//             <h3 className="text-lg font-semibold text-gray-800 mb-2">Confirmer la suppression</h3>
//             <p className="text-gray-600 mb-4">
//               Êtes-vous sûr de vouloir supprimer le produit "{deleteConfirm.productName}" ? Cette action est irréversible.
//             </p>
//             <div className="flex justify-end space-x-3">
//               <button
//                 onClick={cancelDelete}
//                 className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
//               >
//                 Annuler
//               </button>
//               <button
//                 onClick={confirmDelete}
//                 className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
//               >
//                 Supprimer
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="max-w-7xl mx-auto">
//         <header className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-800">Tableau de bord Producteur</h1>
//           <p className="text-gray-600">Gérez vos produits et commandes en un seul endroit</p>
//         </header>

//         {/* Navigation par onglets */}
//         <div className="mb-8 bg-white rounded-xl shadow-sm p-1 border border-gray-200">
//           <nav className="flex flex-wrap gap-2">
//             <button
//               onClick={() => setActiveTab("products")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "products"
//                   ? "bg-green-600 text-white shadow-md"
//                   : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//               }`}
//             >
//               Mes Produits
//             </button>
//             <button
//               onClick={() => setActiveTab("orders")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "orders"
//                   ? "bg-green-600 text-white shadow-md"
//                   : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//               }`}
//             >
//               Commandes
//             </button>
//             <button
//               onClick={() => setActiveTab("create")}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 activeTab === "create"
//                   ? "bg-green-600 text-white shadow-md"
//                   : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//               }`}
//             >
//               + Nouveau Produit
//             </button>
//             {editingProduct && (
//               <button
//                 onClick={() => setActiveTab("edit")}
//                 className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                   activeTab === "edit"
//                     ? "bg-green-600 text-white shadow-md"
//                     : "text-gray-600 hover:text-green-700 hover:bg-green-50"
//                 }`}
//               >
//                 Modifier Produit
//               </button>
//             )}
//           </nav>
//         </div>

//         {/* Formulaire création produit */}
//         {activeTab === "create" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-green-100">
//             <div className="flex items-center mb-6">
//               <div className="bg-green-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                 </svg>
//               </div>
//               <h2 className="text-xl font-semibold text-gray-800">Créer un nouveau produit</h2>
//             </div>
            
//             <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
//                 <input
//                   type="text"
//                   placeholder="Nom du produit"
//                   value={newProduct.name}
//                   onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   placeholder="Ex: Légumes, Fruits, etc."
//                   value={newProduct.category}
//                   onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
//                 <input
//                   type="number"
//                   placeholder="0"
//                   min="0"
//                   value={newProduct.price}
//                   onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité *</label>
//                 <input
//                   type="number"
//                   placeholder="0"
//                   min="0"
//                   value={newProduct.quantity}
//                   onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description *</label>
//                 <textarea
//                   placeholder="Décrivez votre produit en détail..."
//                   value={newProduct.description}
//                   onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => setActiveTab("products")}
//                   className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center shadow-md hover:shadow-lg"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                   </svg>
//                   Créer le produit
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Formulaire modification produit */}
//         {activeTab === "edit" && editingProduct && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8 border-l-4 border-green-500">
//             <div className="flex items-center mb-6">
//               <div className="bg-green-100 p-3 rounded-full mr-4">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                 </svg>
//               </div>
//               <h2 className="text-xl font-semibold text-gray-800">Modifier le produit</h2>
//             </div>
            
//             <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
//                 <input
//                   type="text"
//                   value={editingProduct.name}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Catégorie</label>
//                 <input
//                   type="text"
//                   value={editingProduct.category}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={editingProduct.price}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700">Quantité *</label>
//                 <input
//                   type="number"
//                   min="0"
//                   value={editingProduct.quantity}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, quantity: Number(e.target.value) })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   required
//                 />
//               </div>
              
//               <div className="space-y-2 md:col-span-2">
//                 <label className="block text-sm font-medium text-gray-700">Description *</label>
//                 <textarea
//                   value={editingProduct.description}
//                   onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
//                   className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
//                   rows={4}
//                   required
//                 />
//               </div>
              
//               <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setEditingProduct(null);
//                     setActiveTab("products");
//                   }}
//                   className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center shadow-md hover:shadow-lg"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 极l4 4L19 7" />
//                   </svg>
//                   Sauvegarder
//                 </button>
//               </div>
//             </form>
//           </section>
//         )}

//         {/* Liste produits */}
//         {activeTab === "products" && (
//           <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
//             <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
//               <h2 className="text-xl font-semibold text-gray-800 mb-4 md:mb-0">Mes produits</h2>
//               <div className="flex space-x-3">
//                 <button 
//                   onClick={() => setActiveTab("create")}
//                   className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700 transition-colors flex items-center shadow-md hover:shadow-lg"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
//                   </svg>
//                   Nouveau produit
//                 </button>
//               </div>
//             </div>
            
//             {products.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun produit</h3>
//                 <p className="mt-2 text-sm text-gray-500">Commencez par créer votre premier produit.</p>
//                 <div className="mt-6">
//                   <button
//                     onClick={() => setActiveTab("create")}
//                     className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
//                   >
//                     Créer un produit
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {products.map((prod) => (
//                   <div key={prod._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
//                     <div className="flex-grow">
//                       <h3 className="font-bold text-lg text-gray-800 mb-2">{prod.name}</h3>
//                       <p className="text-gray-600 text-sm mb-4 line-clamp-2">{prod.description}</p>
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-green-700 font-semibold">{prod.price.toLocaleString()} GNF</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${prod.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                           {prod.quantity > 0 ? `${prod.quantity} disponible(s)` : 'Rupture'}
//                         </span>
//                       </div>
//                       <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg mb-4">
//                         Catégorie: {prod.category || "Non spécifiée"}
//                       </div>
//                     </div>
//                     <div className="flex justify-between pt-4 border-t border-gray-100">
//                       <button
//                         onClick={() => handleEditProduct(prod)}
//                         className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm flex items-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//                         </svg>
//                         Modifier
//                       </button>
//                       <button
//                         onClick={() => showDeleteConfirm(prod._id, prod.name)}
//                         className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm flex items-center"
//                       >
//                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1极-4a1 1 0 00-1 1v3M4 7h16" />
//                         </svg>
//                         Supprimer
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}

//         {/* Liste commandes */}
//         {activeTab === "orders" && (
//           <section className="bg-white shadow-lg rounded-xl p-6">
//             <h2 className="text-xl font-semibold mb-6 text-gray-800">Commandes reçues</h2>
//             {orders.length === 0 ? (
//               <div className="text-center py-12">
//                 <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                 </svg>
//                 <h3 className="mt-4 text-lg font-medium text-gray-900">Aucune commande</h3>
//                 <p className="mt-2 text-sm text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
//               </div>
//             ) : (
//               <div className="space-y-6">
//                 {orders.map((order) => (
//                   <div key={order._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
//                     <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           Commande #{order._id.slice(-6).toUpperCase()}
//                         </p>
//                         <p className="text-sm text-gray-600 mt-1">
//                           Client: <span className="font-medium">{order?.client?.pseudo}</span> ({order?.client?.email})
//                         </p>
//                         <p className="text-sm text-gray-600">
//                           Date: {new Date(order.createdAt).toLocaleDateString('fr-FR')}
//                         </p>
//                       </div>
//                       <div className="mt-2 md:mt-0">
//                         <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
//                           Total: {order.totalAmount.toLocaleString()} GNF
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="mb-4">
//                       <div className="flex items-center mb-2">
//                         <span className="font-medium text-gray-700 mr-2">Statut:</span>
//                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                           order.status === "livrée" 
//                             ? "bg-green-100 text-green-800"
//                             : order.status === "validée"
//                             ? "bg-blue-100 text-blue-800"
//                             : "bg-yellow-100 text-yellow-800"
//                         }`}>
//                           {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
//                         </span>
//                       </div>
                      
//                       <div className="flex flex-wrap gap-2 mt-3">
//                         {["en attente", "validée", "livrée"].map((s) => (
//                           <button
//                             key={s}
//                             onClick={() => updateOrderStatus(order._id, s)}
//                             className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 flex items-center ${
//                               order.status === s
//                                 ? "bg-green-600 text-white shadow-md"
//                                 : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//                             }`}
//                           >
//                             {order.status === s && (
//                               <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                               </svg>
//                             )}
//                             Marquer comme {s}
//                           </button>
//                         ))}
//                       </div>
//                     </div>
                    
//                     <div className="border-t border-gray-200 pt-4">
//                       <h4 className="font-medium text-gray-700 mb-2">Produits commandés:</h4>
//                       <ul className="space-y-2">
//                         {order.products.map((p, idx) =>
//                           p.product ? (
//                             <li key={idx} className="flex justify-between text-sm bg-gray-50 p-2 rounded-lg">
//                               <span className="font-medium">{p.product.name} x {p.quantity}</span>
//                               <span className="text-gray-600">{p.product.price.toLocaleString()} GNF/unité</span>
//                             </li>
//                           ) : null
//                         )}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </section>
//         )}
//       </div>
//     </div>
//     </MainLayout>
//   );
// };

// export default DashboardProducteur;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../layouts/MainLayout";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
}

interface OrderProduct {
  product: {
    _id: string;
    name: string;
    price: number;
  } | null;
  quantity: number;
}

interface Order {
  _id: string;
  client: {
    pseudo: string;
    email: string;
  };
  products: OrderProduct[];
  totalAmount: number;
  status: string;
  createdAt: string;
}

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const DashboardProducteur: React.FC = () => {
  const { user, token } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("products");
  const [notification, setNotification] = useState<{type: string, message: string} | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{show: boolean, productId: string | null, productName: string}>({
    show: false,
    productId: null,
    productName: ""
  });

  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: 0,
    quantity: 0,
    category: "",
  });

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Afficher une notification temporaire
  const showNotification = (type: string, message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  // 🔹 Charger les produits du producteur
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/products/myProducts/${user?.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Erreur produits:", err);
      showNotification("error", "Erreur lors du chargement des produits");
    }
  };

  // 🔹 Charger les commandes du producteur
  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/commandes/productOrders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data.orders);
    } catch (err) {
      console.error("Erreur commandes:", err);
      showNotification("error", "Erreur lors du chargement des commandes");
    }
  };

  // 🔹 Créer un produit
  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/api/products/create`, newProduct, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNewProduct({ name: "", description: "", price: 0, quantity: 0, category: "" });
      fetchProducts();
      showNotification("success", "Produit créé avec succès");
      setActiveTab("products");
    } catch (err) {
      console.error("Erreur création produit:", err);
      showNotification("error", "Erreur lors de la création du produit");
    }
  };

  // 🔹 Préparer modification produit
  const handleEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setActiveTab("edit");
  };

  // 🔹 Sauvegarder modification produit
  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      await axios.put(
        `${API_BASE}/api/products/update/${editingProduct._id}`,
        editingProduct,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingProduct(null);
      setActiveTab("products");
      fetchProducts();
      showNotification("success", "Produit modifié avec succès");
    } catch (err) {
      console.error("Erreur modification produit:", err);
      showNotification("error", "Erreur lors de la modification du produit");
    }
  };

  // 🔹 Afficher message de confirmation de suppression
  const showDeleteConfirm = (productId: string, productName: string) => {
    setDeleteConfirm({
      show: true,
      productId,
      productName
    });
  };

  // 🔹 Annuler la suppression
  const cancelDelete = () => {
    setDeleteConfirm({
      show: false,
      productId: null,
      productName: ""
    });
  };

  // 🔹 Confirmer suppression produit
  const confirmDelete = async () => {
    if (!deleteConfirm.productId) return;

    try {
      await axios.delete(`${API_BASE}/api/products/delete/${deleteConfirm.productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
      showNotification("success", "Produit supprimé avec succès");
      setDeleteConfirm({
        show: false,
        productId: null,
        productName: ""
      });
    } catch (err) {
      console.error("Erreur suppression produit:", err);
      showNotification("error", "Erreur lors de la suppression du produit");
    }
  };

  // 🔹 Mettre à jour statut commande
  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await axios.put(
        `${API_BASE}/api/commandes/status/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders();
      showNotification("success", "Statut de commande mis à jour");
    } catch (err) {
      console.error("Erreur update statut:", err);
      showNotification("error", "Erreur lors de la mise à jour du statut");
    }
  };

  useEffect(() => {
    if (user) {
      setLoading(true);
      Promise.all([fetchProducts(), fetchOrders()]).finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) return (
    <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
    </div>
  );

  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation fixe en haut */}
        <div className="sticky top-0 z-40 bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div>
                <h1 className="text-2xl font-bold text-green-800">Tableau de bord Producteur</h1>
                <p className="text-sm text-gray-600 hidden md:block">Gérez vos produits et commandes</p>
              </div>
              
              <nav className="flex space-x-2">
                <button
                  onClick={() => setActiveTab("products")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === "products"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  Mes Produits
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === "orders"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  Commandes
                </button>
                <button
                  onClick={() => setActiveTab("create")}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === "create"
                      ? "bg-green-600 text-white shadow-md"
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  + Nouveau
                </button>
                {editingProduct && (
                  <button
                    onClick={() => setActiveTab("edit")}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      activeTab === "edit"
                        ? "bg-green-600 text-white shadow-md"
                        : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                    }`}
                  >
                    Modifier
                  </button>
                )}
              </nav>
            </div>
          </div>
        </div>

        {/* Contenu principal avec padding pour compenser la navigation fixe */}
        <div className="pt-20 p-4 md:p-6">
          {/* Notification */}
          {notification && (
            <div className={`fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg text-white ${
              notification.type === "success" ? "bg-green-600" : "bg-red-600"
            }`}>
              {notification.message}
            </div>
          )}

          {/* Message de confirmation de suppression */}
          {deleteConfirm.show && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Confirmer la suppression</h3>
                <p className="text-gray-600 mb-4">
                  Êtes-vous sûr de vouloir supprimer le produit "{deleteConfirm.productName}" ? Cette action est irréversible.
                </p>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={cancelDelete}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={confirmDelete}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-7xl mx-auto">
            {/* Formulaire création produit */}
            {activeTab === "create" && (
              <section className="bg-white shadow-lg rounded-xl p-6 mb-8 border border-green-100">
                <div className="flex items-center mb-6">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-800">Créer un nouveau produit</h2>
                </div>
                
                <form onSubmit={handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
                    <input
                      type="text"
                      placeholder="Nom du produit"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Catégorie</label>
                    <input
                      type="text"
                      placeholder="Ex: Légumes, Fruits, etc."
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
                    <input
                      type="number"
                      placeholder="0"
                      min="0"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Quantité *</label>
                    <input
                      type="number"
                      placeholder="0"
                      min="0"
                      value={newProduct.quantity}
                      onChange={(e) => setNewProduct({ ...newProduct, quantity: Number(e.target.value) })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description *</label>
                    <textarea
                      placeholder="Décrivez votre produit en détail..."
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      rows={4}
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveTab("products")}
                      className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center shadow-md hover:shadow-lg"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 极 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Créer le produit
                    </button>
                  </div>
                </form>
              </section>
            )}

            {/* Formulaire modification produit */}
            {activeTab === "edit" && editingProduct && (
              <section className="bg-white shadow-lg rounded-xl p-6 mb-8 border-l-4 border-green-500">
                <div className="flex items-center mb-6">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2极11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 极 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-800">Modifier le produit</h2>
                </div>
                
                <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:极rid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Nom du produit *</label>
                    <input
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Catégorie</label>
                    <input
                      type="text"
                      value={editingProduct.category}
                      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Prix (GNF) *</label>
                    <input
                      type="number"
                      min="0"
                      value={editingProduct.price}
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2极ocus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Quantité *</label>
                    <input
                      type="number"
                      min="0"
                      value={editingProduct.quantity}
                      onChange={(e) => setEditingProduct({ ...editingProduct, quantity: Number(e.target.value) })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description *</label>
                    <textarea
                      value={editingProduct.description}
                      onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      rows={4}
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2 flex justify-end space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setActiveTab("products");
                      }}
                      className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center shadow-md hover:shadow-lg"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Sauvegarder
                    </button>
                  </div>
                </form>
              </section>
            )}

            {/* Liste produits */}
            {activeTab === "products" && (
              <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4 md:mb-0">Mes produits</h2>
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => setActiveTab("create")}
                      className="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700 transition-colors flex items-center shadow-md hover:shadow-lg"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6极0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Nouveau produit
                    </button>
                  </div>
                </div>
                
                {products.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-16" />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun produit</h3>
                    <p className="mt-2 text-sm text-gray-500">Commencez par créer votre premier produit.</p>
                    <div className="mt-6">
                      <button
                        onClick={() => setActiveTab("create")}
                        className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                      >
                        Créer un produit
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((prod) => (
                      <div key={prod._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col">
                        <div className="flex-grow">
                          <h3 className="font-bold text-lg text-gray-800 mb-2">{prod.name}</h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{prod.description}</p>
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-green-700 font-sem极old">{prod.price.toLocaleString()} GNF</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${prod.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {prod.quantity > 0 ? `${prod.quantity} disponible(s)` : 'Rupture'}
                            </span>
                          </div>
                          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded-lg mb-4">
                            Catégorie: {prod.category || "Non spécifiée"}
                          </div>
                        </div>
                        <div className="flex justify-between pt-4 border-t border-gray-100">
                          <button
                            onClick={() => handleEditProduct(prod)}
                            className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm flex items-center"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Modifier
                          </button>
                          <button
                            onClick={() => showDeleteConfirm(prod._id, prod.name)}
                            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm flex items-center"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Supprimer
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Liste commandes */}
            {activeTab === "orders" && (
              <section className="bg-white shadow-lg rounded-xl p-6">
                <h2 className="text-xl font-semibold mb-6 text-gray-800">Commandes reçues</h2>
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9极14l1 12H4L5 9z" />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">Aucune commande</h3>
                    <p className="mt-2 text-sm text-gray-500">Vous n'avez pas encore reçu de commandes.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div key={order._id} className="border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                          <div>
                            <p className="font-semibold text-gray-800">
                              Commande #{order._id.slice(-6).toUpperCase()}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                              Client: <span className="font-medium">{order?.client?.pseudo}</span> ({order?.client?.email})
                            </p>
                            <p className="text-sm text-gray-600">
                              Date: {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                          <div className="mt-2 md:mt-0">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                              Total: {order.totalAmount.toLocaleString()} GNF
                            </span>
                          </div>
                        </div>
                        
                        <div className="mb-4">
                          <div className="极lex items-center mb-2">
                            <span className="font-medium text-gray-700 mr-2">Statut:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              order.status === "livrée" 
                                ? "bg-green-100 text-green-800"
                                : order.status === "validée"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 mt-3">
                            {["en attente", "validée", "livrée"].map((s) => (
                              <button
                                key={s}
                                onClick={() => updateOrderStatus(order._id, s)}
                                className={`px-3 py-1.5 rounded-lg text-sm transition-colors duration-200 flex items-center ${
                                  order.status === s
                                    ? "bg-green-600 text-white shadow-md"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                              >
                                {order.status === s && (
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                                Marquer comme {s}
                              </button>
                            ))}
                          </div>
                        </div>
                        
                        <div className="border-t border-gray-200 pt-4">
                          <h4 className="font-medium text-gray-700 mb-2">Produits commandés:</h4>
                          <ul className="space-y-2">
                            {order.products.map((p, idx) =>
                              p.product ? (
                                <li key={idx} className="flex justify-between text-sm bg-gray-50 p-2 rounded-lg">
                                  <span className="font-medium">{p.product.name} x {p.quantity}</span>
                                  <span className="text-gray-600">{p.product.price.toLocaleString()} GNF/unité</span>
                                </li>
                              ) : null
                            )}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default DashboardProducteur;