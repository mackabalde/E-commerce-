// import { Link } from "react-router-dom";

// function CardProduct({ product }: { product: any }) {
//   return (
//     <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition">
//       <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
//       <div className="p-4">
//         <h3 className="text-lg font-bold">{product.name}</h3>
//         <p className="text-gray-600">{product.price} GNF</p>
//         <Link
//           to={`/products/${product._id}`}
//           className="mt-2 inline-block text-green-600 hover:underline"
//         >
//           Voir détail
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default CardProduct;

// amelioration du design

// import { Link } from "react-router-dom";
// import { useState } from "react";

// function CardProduct({ product }: { product: any }) {
//   const [imageLoaded, setImageLoaded] = useState(false);
//   const [imageError, setImageError] = useState(false);

//   // Fonction pour formater le prix avec des séparateurs de milliers
//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat('fr-FR').format(price);
//   };

//   return (
//     <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
//       <div className="relative overflow-hidden">
//         <div className="h-56 bg-gray-200 flex items-center justify-center">
//           {!imageLoaded && !imageError && (
//             <div className="animate-pulse bg-gray-300 w-full h-full"></div>
//           )}
//           {imageError ? (
//             <div className="text-gray-400 flex flex-col items-center justify-center h-full">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//               </svg>
//               <span className="text-sm mt-2">Image non disponible</span>
//             </div>
//           ) : (
//             <img 
//               src={product.image} 
//               alt={product.name}
//               className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
//               onLoad={() => setImageLoaded(true)}
//               onError={() => setImageError(true)}
//             />
//           )}
//         </div>
//         <div className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
//           Nouveau
//         </div>
//       </div>
      
//       <div className="p-5">
//         <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 h-14 overflow-hidden" title={product.name}>
//           {product.name}
//         </h3>
        
//         <div className="flex items-center mb-2">
//           <div className="flex text-yellow-400">
//             {[...Array(5)].map((_, i) => (
//               <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
//                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//               </svg>
//             ))}
//           </div>
//           <span className="text-gray-500 text-xs ml-1">(12)</span>
//         </div>
        
//         <p className="text-2xl font-bold text-green-700 mb-4">{formatPrice(product.price)} GNF</p>
        
//         <div className="flex justify-between items-center">
//           <Link
//             to={`/products/${product._id}`}
//             className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-300 flex items-center"
//           >
//             Voir détail
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//             </svg>
//           </Link>
          
//           <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600 transition-colors duration-300">
//             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
//             </svg>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CardProduct;

import { Link } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

function CardProduct({ product }: { product: any }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {halfStar && (
          <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.122-6.545L.487 6.91l6.561-.955L10 0l2.952 5.955 6.561.955-4.757 4.635 1.122 6.545z" />
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="h-4 w-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.122-6.545L.487 6.91l6.561-.955L10 0l2.952 5.955 6.561.955-4.757 4.635 1.122 6.545z" />
          </svg>
        ))}
      </>
    );
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
      <div className="relative overflow-hidden">
        <div className="h-56 bg-gray-200 flex items-center justify-center">
          {!imageLoaded && !imageError && (
            <div className="animate-pulse bg-gray-300 w-full h-full"></div>
          )}
          {imageError ? (
            <div className="text-gray-400 flex flex-col items-center justify-center h-full">
              <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm mt-2">Image non disponible</span>
            </div>
          ) : (
            <img 
              src={product.image} 
              alt={product.name}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}
        </div>
        <div className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          Nouveau
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 h-14 overflow-hidden" title={product.name}>
          {product.name}
        </h3>

        <div className="flex items-center mb-2">
          <div className="flex">{renderStars(product.rating || 0)}</div>
          <span className="text-gray-500 text-xs ml-1">({product.reviews || 0})</span>
        </div>

        <p className="text-2xl font-bold text-green-700 mb-4">{formatPrice(product.price)} GNF</p>

        <div className="flex justify-between items-center">
          <Link
            to={`/products/${product._id}`}
            className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-300 flex items-center"
          >
            Voir détail
            <svg className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <button 
            onClick={() => addToCart(product)} 
            className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600 transition-colors duration-300"
            title="Ajouter au panier"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardProduct;