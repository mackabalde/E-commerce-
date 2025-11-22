

// import { useState } from "react";
// import products from "../data/products";
// import CardProduit from "../components/cardProduct/CardProduct";


// export default function Produits() {
//   const [search, setSearch] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [category, setCategory] = useState("Tous");

//   // Extraire les catégories uniques
//   const categories = ["Tous", ...new Set(products.map((p) => p.category))];

//   // Filtrage dynamique
//   const filteredProducts = products.filter((prod) => {
//     const matchesSearch = prod.name
//       .toLowerCase()
//       .includes(search.toLowerCase());
//     const matchesPrice = maxPrice ? prod.price <= maxPrice : true;
//     const matchesCategory =
//       category === "Tous" ? true : prod.category === category;

//     return matchesSearch && matchesPrice && matchesCategory;
//   });

//   return (
//     <div className="px-6 py-10">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800"> Nos Produits</h1>

//       {/* Barre de recherche et filtres */}
//       <div className="flex flex-col md:flex-row gap-4 mb-8">
//         {/* Recherche */}
//         <input
//           type="text"
//           placeholder="Rechercher un produit..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded px-4 py-2 flex-1"
//         />

//         {/* Filtre prix */}
//         <input
//           type="number"
//           placeholder="Prix max (GNF)"
//           value={maxPrice}
//           onChange={(e) => setMaxPrice(e.target.value)}
//           className="border rounded px-4 py-2 w-full md:w-48"
//         />

//         {/* Filtre catégorie */}
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="border rounded px-4 py-2 w-full md:w-48"
//         >
//           {categories.map((cat, index) => (
//             <option key={index} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Grille de produits */}
//       {filteredProducts.length > 0 ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {filteredProducts.map((prod) => (
//             <CardProduit key={prod.id} product={prod} />
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-500">Aucun produit trouvé </p>
//       )}
//     </div>
//   );
// }


// super

// import { useEffect, useState } from "react";
// import axios from "axios";
// import CardProduct from "../components/cardProduct/CardProduct";

// const API_URL = "http://localhost:5000/api/products/allProducts";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filtered, setFiltered] = useState([]);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const { data } = await axios.get(API_URL);
//       setProducts(data);
//       setFiltered(data); // initialisation
//     };
//     fetchProducts();
//   }, []);

//   useEffect(() => {
//     setFiltered(
//       products.filter((p) =>
//         p.name.toLowerCase().includes(search.toLowerCase())
//       )
//     );
//   }, [search, products]);

//   return (
//     <div className="p-6">
//       {/* Champ de recherche */}
//       <div className="mb-6 flex justify-center">
//         <input
//           type="text"
//           placeholder="Rechercher un produit..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded-xl px-4 py-2 w-full md:w-1/2 focus:outline-green-600"
//         />
//       </div>

//       {/* Liste des produits */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {filtered.map((product) => (
//           <CardProduct key={product._id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Products;


// import { useEffect, useState } from "react";
// import axios from "axios";
// import CardProduct from "../components/cardProduct/CardProduct";

// const API_URL = "http://localhost:5000/api/products/allProducts";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [category, setCategory] = useState("Tous");
//   const [filtered, setFiltered] = useState([]);

//   // Liste statique des catégories
//   const categories = ["Tous", "Légumes", "Fruits", "Céréales", "Produits laitiers", "Viandes"];

//   // Récupération des produits depuis l'API
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const { data } = await axios.get(API_URL);
//         setProducts(data);
//         setFiltered(data); // Initialisation
//       } catch (err) {
//         console.error("Erreur chargement produits :", err.message);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // Mise à jour du filtrage
//   useEffect(() => {
//     const filteredList = products.filter((prod) => {
//       const matchesSearch = prod.name.toLowerCase().includes(search.toLowerCase());
//       const matchesPrice = maxPrice ? prod.price <= parseFloat(maxPrice) : true;
//       const matchesCategory = category === "Tous" ? true : prod.category === category;
//       return matchesSearch && matchesPrice && matchesCategory;
//     });
//     setFiltered(filteredList);
//   }, [search, maxPrice, category, products]);

//   return (
//     <div className="px-6 py-10">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Nos Produits</h1>

//       {/* Barre de recherche et filtres */}
//       <div className="flex flex-col md:flex-row gap-4 mb-8">
//         {/* Recherche */}
//         <input
//           type="text"
//           placeholder="Rechercher un produit..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded px-4 py-2 flex-1"
//         />

//         {/* Filtre prix */}
//         <input
//           type="number"
//           placeholder="Prix max (GNF)"
//           value={maxPrice}
//           onChange={(e) => setMaxPrice(e.target.value)}
//           className="border rounded px-4 py-2 w-full md:w-48"
//         />

//         {/* Filtre catégorie */}
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="border rounded px-4 py-2 w-full md:w-48"
//         >
//           {categories.map((cat, index) => (
//             <option key={index} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Grille de produits */}
//       {filtered.length > 0 ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {filtered.map((prod) => (
//             <CardProduct key={prod._id} product={prod} />
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-500">Aucun produit trouvé</p>
//       )}
//     </div>
//   );
// }

// // export default Products;




// import { useEffect, useState } from "react";
// import axios from "axios";
// import CardProduct from "../components/cardProduct/CardProduct";

// const API_URL = "http://localhost:5000/api/products/allProducts";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [maxPrice, setMaxPrice] = useState("");
//   const [category, setCategory] = useState("Tous");
//   const [filtered, setFiltered] = useState([]);

//   // Liste statique des catégories
//   const categories = ["Tous", "Légumes", "Fruits", "Céréales"];

//   // Récupération des produits depuis l'API
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const { data } = await axios.get(API_URL);
//         console.log("Produits reçus :", data); // Debug
//         setProducts(data);
//         setFiltered(data);
//       } catch (err) {
//         console.error("Erreur chargement produits :", err.message);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // Mise à jour du filtrage
//   useEffect(() => {
//     const filteredList = products.filter((prod) => {
//       const matchesSearch = prod.name?.toLowerCase().includes(search.toLowerCase());
//       const matchesPrice = maxPrice ? prod.price <= parseFloat(maxPrice) : true;
//       const matchesCategory =
//         category === "Tous"
//           ? true
//           : prod.category?.toLowerCase() === category.toLowerCase();

//       return matchesSearch && matchesPrice && matchesCategory;
//     });

//     setFiltered(filteredList);
//   }, [search, maxPrice, category, products]);

//   return (
//     <div className="px-6 py-10">
//       <h1 className="text-3xl font-bold mb-6 text-gray-800">Nos Produits</h1>

//       {/* Barre de recherche et filtres */}
//       <div className="flex flex-col md:flex-row gap-4 mb-8">
//         <input
//           type="text"
//           placeholder="Rechercher un produit..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded px-4 py-2 flex-1"
//         />

//         <input
//           type="number"
//           placeholder="Prix max (GNF)"
//           value={maxPrice}
//           onChange={(e) => setMaxPrice(e.target.value)}
//           className="border rounded px-4 py-2 w-full md:w-48"
//         />

//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="border rounded px-4 py-2 w-full md:w-48"
//         >
//           {categories.map((cat, index) => (
//             <option key={index} value={cat}>
//               {cat}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Grille de produits */}
//       {filtered.length > 0 ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {filtered.map((prod) => (
//             <CardProduct key={prod._id} product={prod} />
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-500">Aucun produit trouvé</p>
//       )}
//     </div>
//   );
// }

// export default Products;


// import { useEffect, useState } from "react";
// import axios from "axios";
// import CardProduct from "../components/cardProduct/CardProduct";
// import MainLayout from "../layouts/MainLayout";

// const API_URL = "http://localhost:5000/api/products/allProducts";

// function Products() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filtered, setFiltered] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState("Tous");
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setIsLoading(true);
//         const { data } = await axios.get(API_URL);
//         setProducts(data);
//         setFiltered(data);
        
//         // Extraire les catégories uniques
//         const uniqueCategories = [...new Set(data.map(product => product.category))];
//         setCategories(["Tous", ...uniqueCategories]);
//       } catch (error) {
//         console.error("Erreur lors du chargement des produits:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchProducts();
//   }, []);

//   useEffect(() => {
//     let result = products;
    
//     // Filtre par recherche
//     if (search) {
//       result = result.filter((p) =>
//         p.name.toLowerCase().includes(search.toLowerCase())
//       );
//     }
    
//     // Filtre par catégorie
//     if (selectedCategory !== "Tous") {
//       result = result.filter((p) => p.category === selectedCategory);
//     }
    
//     setFiltered(result);
//   }, [search, products, selectedCategory]);

//   return (
//     <MainLayout>
//       <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* En-tête */}
//         <div className="text-center mb-12">
//           <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
//             Nos Produits Locaux
//           </h1>
//           <p className="text-lg text-gray-600 max-w-3xl mx-auto">
//             Découvrez des produits frais et de qualité, directement des producteurs guinéens
//           </p>
//         </div>

//         {/* Filtres et recherche */}
//         <div className="mb-10 bg-white p-6 rounded-2xl shadow-lg">
//           <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
//             {/* Champ de recherche */}
//             <div className="relative w-full md:w-1/2">
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
//                 </svg>
//               </div>
//               <input
//                 type="text"
//                 placeholder="Rechercher un produit..."
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 className="pl-10 border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
//               />
//             </div>

//             {/* Filtre par catégorie */}
//             <div className="w-full md:w-auto">
//               <select
//                 value={selectedCategory}
//                 onChange={(e) => setSelectedCategory(e.target.value)}
//                 className="border rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
//               >
//                 {categories.map((category) => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Indicateur de résultats */}
//         <div className="mb-6 flex justify-between items-center">
//           <p className="text-gray-600">
//             {filtered.length} produit{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}
//           </p>
//           {search && (
//             <button 
//               onClick={() => setSearch("")}
//               className="text-green-600 hover:text-green-800 flex items-center text-sm"
//             >
//               Effacer la recherche
//               <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
//               </svg>
//             </button>
//           )}
//         </div>

//         {/* État de chargement */}
//         {isLoading ? (
//           <div className="flex justify-center items-center py-20">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-600"></div>
//           </div>
//         ) : (
//           <>
//             {/* Liste des produits */}
//             {filtered.length > 0 ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                 {filtered.map((product) => (
//                   <CardProduct key={product._id} product={product} />
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-16 bg-white rounded-2xl shadow">
//                 <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
//                 </svg>
//                 <h3 className="mt-4 text-xl font-medium text-gray-700">Aucun produit trouvé</h3>
//                 <p className="mt-2 text-gray-500">
//                   Essayez d'ajuster votre recherche ou votre filtre pour voir plus de résultats.
//                 </p>
//                 {(search || selectedCategory !== "Tous") && (
//                   <button
//                     onClick={() => {
//                       setSearch("");
//                       setSelectedCategory("Tous");
//                     }}
//                     className="mt-4 px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors duration-300"
//                   >
//                     Réinitialiser les filtres
//                   </button>
//                 )}
//               </div>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//     </MainLayout>
//   );
// }

// export default Products;


import { useEffect, useState } from "react";
import axios from "axios";
import CardProduct from "../components/cardProduct/CardProduct";
import MainLayout from "../layouts/MainLayout";

const API_URL = "http://localhost:5000/api/products/allProducts";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [categories, setCategories] = useState([]);
  const [sortOption, setSortOption] = useState("name"); // Nouvel état pour le tri

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(API_URL);
        setProducts(data);
        setFiltered(data);
        
        // Extraire les catégories uniques
        const uniqueCategories = [...new Set(data.map(product => product.category))];
        setCategories(["Tous", ...uniqueCategories]);
      } catch (error) {
        console.error("Erreur lors du chargement des produits:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = products;
    
    // Filtre par recherche
    if (search) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    // Filtre par catégorie
    if (selectedCategory !== "Tous") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    
    // Trier les résultats
    result = sortProducts(result, sortOption);
    
    setFiltered(result);
  }, [search, products, selectedCategory, sortOption]);

  // Fonction de tri
  const sortProducts = (products, option) => {
    const sorted = [...products];
    switch(option) {
      case "name":
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case "price-asc":
        return sorted.sort((a, b) => a.price - b.price);
      case "price-desc":
        return sorted.sort((a, b) => b.price - a.price);
      case "newest":
        return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      default:
        return sorted;
    }
  };

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* En-tête amélioré avec animation */}
          <div className="text-center mb-12 transform transition-all duration-500 hover:scale-105">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-700 to-teal-600 mb-4">
              Nos Produits Locaux
            </h1>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Découvrez des produits frais et de qualité, directement issus du terroir guinéen
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-teal-400 mx-auto mt-6 rounded-full"></div>
          </div>

          {/* Section de filtres améliorée */}
          <div className="mb-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 transition-all duration-300 hover:shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-6 items-stretch">
              {/* Champ de recherche amélioré */}
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 shadow-sm"
                />
              </div>

              {/* Filtre par catégorie amélioré */}
              <div className="relative w-full lg:w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-10 border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 appearance-none shadow-sm"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nouveau filtre de tri */}
              <div className="relative w-full lg:w-64">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"></path>
                  </svg>
                </div>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="pl-10 border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 appearance-none shadow-sm"
                >
                  <option value="name">Nom (A-Z)</option>
                  <option value="price-asc">Prix (Croissant)</option>
                  <option value="price-desc">Prix (Décroissant)</option>
                  <option value="newest">Plus récent</option>
                </select>
              </div>
            </div>
          </div>

          {/* Indicateur de résultats amélioré */}
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-gray-700 font-medium bg-green-50 px-4 py-2 rounded-lg">
              {filtered.length} produit{filtered.length !== 1 ? 's' : ''} disponible{filtered.length !== 1 ? 's' : ''}
            </p>
            {(search || selectedCategory !== "Tous") && (
              <button 
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("Tous");
                }}
                className="flex items-center text-green-600 hover:text-green-800 transition-colors duration-300 px-4 py-2 bg-white rounded-lg border border-green-100 hover:border-green-300"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                Réinitialiser les filtres
              </button>
            )}
          </div>

          {/* État de chargement amélioré */}
          {isLoading ? (
            <div className="flex flex-col justify-center items-center py-20 space-y-4">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500"></div>
              <p className="text-gray-600">Chargement des produits...</p>
            </div>
          ) : (
            <>
              {/* Liste des produits avec animation d'entrée */}
              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filtered.map((product, index) => (
                    <div 
                      key={product._id} 
                      className="transform transition-all duration-500 hover:-translate-y-2"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CardProduct product={product} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-300 hover:shadow-xl">
                  <div className="w-24 h-24 mx-auto bg-green-50 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-gray-800">Aucun produit trouvé</h3>
                  <p className="mt-2 text-gray-600 max-w-md mx-auto">
                    Essayez d'ajuster votre recherche ou vos filtres pour voir plus de résultats.
                  </p>
                  {(search || selectedCategory !== "Tous") && (
                    <button
                      onClick={() => {
                        setSearch("");
                        setSelectedCategory("Tous");
                      }}
                      className="mt-6 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:from-green-600 hover:to-teal-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      Réinitialiser tous les filtres
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

export default Products;