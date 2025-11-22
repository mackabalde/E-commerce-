// import { createContext, useContext, useState } from "react";

// // Création du contexte
// const CartContext = createContext();

// // Hook personnalisé pour utiliser le contexte facilement
// export const useCart = () => {
//   return useContext(CartContext);
// };

// // Provider qui englobe toute l'application
// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]); // panier vide au départ

//   // Ajouter un produit au panier
//   const addToCart = (product) => {
//     setCart((prevCart) => {
//       // Vérifier si le produit existe déjà
//       const existingProduct = prevCart.find((item) => item.id === product.id);

//       if (existingProduct) {
//         // S'il existe déjà, augmenter la quantité
//         return prevCart.map((item) =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       } else {
//         // Sinon, l'ajouter avec quantité 1
//         return [...prevCart, { ...product, quantity: 1 }];
//       }
//     });
//   };

//   // Supprimer un produit du panier
//   const removeFromCart = (id) => {
//     setCart((prevCart) => prevCart.filter((item) => item.id !== id));
//   };

//   // Vider complètement le panier
//   const clearCart = () => {
//     setCart([]);
//   };

//   // Calcul du total du panier
//   const total = cart.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{ cart, addToCart, removeFromCart, clearCart, total }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// import { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     setCart((prev) => {
//       const exist = prev.find((item) => item._id === product._id);
//       if (exist) {
//         return prev.map((item) =>
//           item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
//         );
//       }
//       return [...prev, { ...product, quantity: 1 }];
//     });
//   };

//   const removeFromCart = (id) => {
//     setCart((prev) => prev.filter((item) => item._id !== id));
//   };

//   const clearCart = () => setCart([]);

//   return (
//     <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);

import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item._id === product._id);
      if (exist) {
        return prev.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
