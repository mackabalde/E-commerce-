// const User = require('../models/userModel');
// const Product = require('../models/productModel');
// const Order = require('../models/orderModel');

// // ✅ Dashboard - statistiques
// exports.getStats = async (req, res) => {
//   try {
//     const usersCount = await User.countDocuments();
//     const productsCount = await Product.countDocuments();
//     const ordersCount = await Order.countDocuments();

//     res.status(200).json({
//       users: usersCount,
//       products: productsCount,
//       orders: ordersCount
//     });
//   } catch (err) {
//     res.status(500).json({ message: 'Erreur stats admin', error: err.message });
//   }
// };
// // ✅ Récupérer tous les utilisateurs
// exports.getUsers = async (req, res) => {
//   try {
//     const users = await User.find().select("-password"); // ⚡ on enlève le mot de passe
//     res.status(200).json(users);
//   } catch (err) {
//     res.status(500).json({ message: "Erreur récupération utilisateurs", error: err.message });
//   }
// };

// // ✅ Récupérer tous les produits
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find().populate("producer", "pseudo email");
//     res.status(200).json(products);
//   } catch (err) {
//     res.status(500).json({ message: "Erreur récupération produits", error: err.message });
//   }
// };
// // ✅ Supprimer un utilisateur
// exports.deleteUser = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const user = await User.findByIdAndDelete(id);

//     if (!user) {
//       return res.status(404).json({ message: "Utilisateur non trouvé" });
//     }

//     res.status(200).json({ message: "Utilisateur supprimé avec succès" });
//   } catch (err) {
//     res.status(500).json({ message: "Erreur suppression utilisateur", error: err.message });
//   }
// };

// // ✅ Supprimer un produit
// exports.deleteProduct = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await Product.findByIdAndDelete(id);

//     if (!product) {
//       return res.status(404).json({ message: "Produit non trouvé" });
//     }

//     res.status(200).json({ message: "Produit supprimé avec succès" });
//   } catch (err) {
//     res.status(500).json({ message: "Erreur suppression produit", error: err.message });
//   }
// };


// controllers/adminController.js
const User = require('../models/userModel');
const Product = require('../models/productModel');
const Order = require('../models/orderModel');

// GET /api/admin/stats
module.exports.getStats = async (req, res) => {
  try {
    // Comptages généraux
    const usersCount = await User.countDocuments();
    const productsCount = await Product.countDocuments();
    const ordersCount = await Order.countDocuments();
    const totalRevenueAgg = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ]);
    const revenue = totalRevenueAgg[0]?.total || 0;

    // Users par rôle
    const usersByRoleAgg = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } }
    ]);
    const usersByRole = { client: 0, producteur: 0, admin: 0 };
    usersByRoleAgg.forEach(u => { usersByRole[u._id] = u.count; });

    // Products par catégorie
    const productsByCategoryAgg = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    const productsByCategory = {};
    productsByCategoryAgg.forEach(p => { productsByCategory[p._id] = p.count; });

    // Orders et revenue par mois
    const ordersByMonthAgg = await Order.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          ordersCount: { $sum: 1 },
          revenue: { $sum: "$totalAmount" }
        }
      }
    ]);
    const ordersByMonth = Array(12).fill(0);
    const revenueByMonth = Array(12).fill(0);
    ordersByMonthAgg.forEach(item => {
      ordersByMonth[item._id - 1] = item.ordersCount;
      revenueByMonth[item._id - 1] = item.revenue;
    });

    res.status(200).json({
      users: usersCount,
      products: productsCount,
      orders: ordersCount,
      revenue, // harmonisé avec front
      usersByRole,
      productsByCategory,
      ordersByMonth,
      revenueByMonth,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// GET /api/admin/users
module.exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// GET /api/admin/products
module.exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("producer", "pseudo email");
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// GET /api/admin/orders
module.exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("client", "pseudo email")
      .populate("products.product", "name price");
    
    // Harmonisation pour le front
    const formattedOrders = orders.map(order => ({
      _id: order._id,
      client: order.client,
      products: order.products.map(p => ({
        ...p._doc,
        name: p.product?.name,
        price: p.product?.price
      })),
      totalAmount: order.totalAmount,
      status: order.status,
      createdAt: order.createdAt
    }));

    res.status(200).json(formattedOrders);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// DELETE /api/admin/users/:id
module.exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// DELETE /api/admin/products/:id
module.exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Produit non trouvé" });
    res.status(200).json({ message: "Produit supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// DELETE /api/admin/orders/:id
module.exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Commande non trouvée" });
    res.status(200).json({ message: "Commande supprimée avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};
