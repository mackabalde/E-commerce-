// const Cart = require('../models/cartModel');

// // ✅ Ajouter ou mettre à jour un article dans le panier
// exports.addToCart = async (req, res) => {
//   const { productId, quantity } = req.body;
//   const userId = req.user.id;

//   try {
//     let cart = await Cart.findOne({ userId });

//     if (!cart) {
//       cart = new Cart({ userId, items: [{ productId, quantity }] });
//     } else {
//       const index = cart.items.findIndex(item => item.productId.toString() === productId);
//       if (index !== -1) {
//         cart.items[index].quantity += quantity;
//       } else {
//         cart.items.push({ productId, quantity });
//       }
//     }

//     cart.updatedAt = Date.now();
//     await cart.save();
//     res.status(200).json(cart);
//   } catch (err) {
//     res.status(500).json({ message: 'Erreur panier', error: err.message });
//   }
// };

// // ✅ Récupérer le panier de l'utilisateur
// exports.getCart = async (req, res) => {
//   try {
//     const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
//     res.status(200).json(cart);
//   } catch (err) {
//     res.status(500).json({ message: 'Erreur récupération panier' });
//   }
// };

// // ✅ Supprimer un article du panier
// exports.removeFromCart = async (req, res) => {
//   try {
//     const cart = await Cart.findOne({ userId: req.user.id });
//     cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);
//     await cart.save();
//     res.status(200).json(cart);
//   } catch (err) {
//     res.status(500).json({ message: 'Erreur suppression article' });
//   }
// };

const Cart = require('../models/cartModel');

// ✅ Ajouter ou mettre à jour un article dans le panier
exports.addToCart = async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user.id;

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [{ productId, quantity }] });
    } else {
      const index = cart.items.findIndex(item => item.productId.toString() === productId);
      if (index !== -1) {
        cart.items[index].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }
    }

    cart.updatedAt = Date.now();
    await cart.save();

    // ✅ Re-populer avant de renvoyer au frontend
    cart = await Cart.findById(cart._id).populate("items.productId");

    // ✅ Filtrer les produits supprimés de la BDD
    cart.items = cart.items.filter(item => item.productId);

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Erreur panier', error: err.message });
  }
};

// ✅ Récupérer le panier de l'utilisateur
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id }).populate("items.productId");

    if (!cart) {
      // ✅ Toujours renvoyer un panier valide même s'il n'existe pas encore
      return res.status(200).json({ userId: req.user.id, items: [] });
    }

    // ✅ Filtrer les produits supprimés de la BDD
    cart.items = cart.items.filter(item => item.productId);

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Erreur récupération panier', error: err.message });
  }
};

// ✅ Supprimer un article du panier
exports.removeFromCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Panier non trouvé" });
    }

    cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);
    await cart.save();

    // ✅ Re-populer pour renvoyer un panier complet et à jour
    cart = await Cart.findById(cart._id).populate("items.productId");

    // ✅ Filtrer les produits supprimés de la BDD
    cart.items = cart.items.filter(item => item.productId);

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression article', error: err.message });
  }
};

// ✅ Mettre à jour la quantité d'un produit du panier
exports.updateCartItem = async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user.id;

  try {
    let cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Panier non trouvé" });
    }

    const index = cart.items.findIndex(item => item.productId.toString() === productId);
    if (index === -1) {
      return res.status(404).json({ message: "Produit non trouvé dans le panier" });
    }

    cart.items[index].quantity = quantity; // 👈 Mettre à jour la quantité exacte
    cart.updatedAt = Date.now();
    await cart.save();

    cart = await Cart.findById(cart._id).populate("items.productId");
    cart.items = cart.items.filter(item => item.productId);

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: 'Erreur mise à jour panier', error: err.message });
  }
};
