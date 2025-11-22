// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";

// const API_URL = "http://localhost:5000/api/products";

// function Dashboard() {
//   const { user } = useAuth();
//   const [products, setProducts] = useState([]);
//   const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "" });

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const { data } = await axios.get(API_URL);
//       setProducts(data.filter(p => p.producerId === user?.id)); // seulement ses produits
//     };
//     fetchProducts();
//   }, [user]);

//   const handleAddProduct = async (e) => {
//     e.preventDefault();
//     const { data } = await axios.post(API_URL, { ...newProduct, producerId: user.id });
//     setProducts([...products, data]);
//     setNewProduct({ name: "", price: "", image: "" });
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Tableau de bord Producteur</h2>

//       <form onSubmit={handleAddProduct} className="mb-6 flex gap-2">
//         <input type="text" placeholder="Nom produit" className="border p-2 rounded" 
//                value={newProduct.name} 
//                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}/>
//         <input type="number" placeholder="Prix" className="border p-2 rounded" 
//                value={newProduct.price} 
//                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}/>
//         <input type="text" placeholder="Image URL" className="border p-2 rounded" 
//                value={newProduct.image} 
//                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}/>
//         <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-xl">Ajouter</button>
//       </form>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {products.map((p) => (
//           <div key={p._id} className="border p-4 rounded-xl">
//             <h3 className="font-bold">{p.name}</h3>
//             <p>{p.price} GNF</p>
//             <img src={p.image} alt={p.name} className="h-32 w-full object-cover"/>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;
