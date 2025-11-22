// import { useParams } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import products from "../data/products";

// export default function ProduitDetail() {
//   const { id } = useParams();
//   const { addToCart } = useCart();
//   const product = products.find((p) => p.id === parseInt(id));

//   if (!product) {
//     return <p className="p-6 text-red-500">Produit introuvable</p>;
//   }

//   return (
//     <div className="px-6 py-10 max-w-3xl mx-auto">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-full h-60 object-cover rounded-lg mb-6"
//       />
//       <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
//       <p className="text-green-600 font-bold text-xl mt-2">
//         {product.price.toLocaleString()} GNF / {product.unit}
//       </p>
//       <p className="mt-4 text-gray-600">
//         Catégorie : <span className="font-semibold">{product.category}</span>
//       </p>

//       <button
//         onClick={() => addToCart(product)}
//         className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700"
//       >
//         Ajouter au panier
//       </button>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import { useCart } from "../context/CartContext";

// const API_URL = "http://localhost:5000/api/products";

// function ProductDetail() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const { addToCart } = useCart();

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const { data } = await axios.get(`${API_URL}/${id}`);
//         setProduct(data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchProduct();
//   }, [id]);

//   if (!product) return <p className="p-6">Chargement...</p>;

//   return (
//     <div className="p-8 max-w-4xl mx-auto">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Image produit */}
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-80 object-cover rounded-xl shadow-md"
//         />

//         {/* Détails */}
//         <div>
//           <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
//           <p className="text-gray-600 mb-4">{product.description}</p>
//           <p className="text-xl font-semibold text-green-700 mb-4">
//             {product.price} GNF
//           </p>

//           <button
//             onClick={() => addToCart(product)}
//             className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700"
//           >
//             Ajoutez au panier
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetail;



import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import MainLayout from "../layouts/MainLayout";

const API_URL = "http://localhost:5000/api/products";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`${API_URL}/${id}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      // Rediriger vers la page de connexion si l'utilisateur n'est pas connecté
      navigate("/login", { 
        state: { 
          message: "Veuillez vous connecter pour ajouter des articles au panier",
          returnUrl: `/product/${id}`
        } 
      });
      return;
    }
    
    // Ajouter le produit au panier avec la quantité sélectionnée
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    
    // Afficher une notification ou un message de confirmation
    // Vous pourriez utiliser un state pour gérer un toast/notification
  };

  const handleImageError = () => {
    setImageError(true);
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-600"></div>
            <p className="mt-4 text-gray-600">Chargement du produit...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Produit non trouvé</h2>
            <Link 
              to="/products" 
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Voir tous les produits
            </Link>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Fil d'Ariane */}
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-green-600 transition-colors">Accueil</Link>
              </li>
              <li className="flex items-center">
                <span className="mx-2">/</span>
                <Link to="/products" className="hover:text-green-600 transition-colors">Produits</Link>
              </li>
              <li className="flex items-center">
                <span className="mx-2">/</span>
                <span className="text-gray-900 truncate max-w-xs">{product.name}</span>
              </li>
            </ol>
          </nav>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
              {/* Image produit */}
              <div className="relative">
                <div className="aspect-w-1 aspect-h-1 rounded-xl overflow-hidden bg-gray-100">
                  {imageError ? (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-xl">
                      <svg className="w-24 h-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 极 002 2z"></path>
                      </svg>
                    </div>
                  ) : (
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={handleImageError}
                      className="w-full h-80 md:h-96 object-cover rounded-xl transition-transform duration-300 hover:scale-105"
                    />
                  )}
                </div>
                
                {/* Badge de catégorie */}
                {product.category && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                      {product.category}
                    </span>
                  </div>
                )}
              </div>

              {/* Détails produit */}
              <div className="flex flex-col justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                  
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">(12 avis)</span>
                  </div>

                  <p className="text-2xl font-bold text-green-700 mb-6">
                    {new Intl.NumberFormat('fr-FR').format(product.price)} GNF
                  </p>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{product.description}</p>
                  </div>

                  {/* Informations supplémentaires */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-sm text-gray-600">Produit local</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-sm text-gray-600">Livraison disponible</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13极4 4L19 7"></path>
                      </svg>
                      <span className="text-sm text-gray-600">Fraîcheur garantie</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-sm text-gray-600">Agriculture durable</span>
                    </div>
                  </div>
                </div>

                {/* Actions d'achat */}
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex items-center mb-4">
                    <span className="text-gray-700 mr-4">Quantité:</span>
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button 
                        onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                        className="px-3 py-1 text-gray-600 hover:text-green-600 transition-colors"
                      >
                        -
                      </button>
                      <span className="px-4 py-1 border-l border-r border-gray-300">{quantity}</span>
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-1 text-gray-600 hover:text-green-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-xl font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                      </svg>
                      Ajouter au panier
                    </button>
                    
                    <button className="flex-1 border border-green-600 text-green-600 py-3 px-6 rounded-xl font-medium hover:bg-green-50 transition-colors duration-300">
                      <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                      </svg>
                      Favoris
                    </button>
                  </div>
                  
                  {!user && (
                    <p className="text-sm text-gray-500 mt-3 text-center">
                      Vous devez être connecté pour ajouter des articles au panier
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section produits similaires */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Produits similaires</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Placeholder pour les produits similaires */}
              <div className="bg-white rounded-2xl shadow-md p-4 text-center">
                <p className="text-gray-500">D'autres produits apparaîtront ici</p>
              </div>
              <div className="bg-white rounded-2xl shadow-md p-4 text-center">
                <p className="text-gray-500">Une fois implémenté</p>
              </div>
              <div className="bg-white rounded-2xl shadow-md p-4 text-center">
                <p className="text-gray-500">Dans une future version</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ProductDetail;
