// const Order = require('../models/orderModel');
// const Product = require('../models/productModel');

// // ✅ Créer une commande (client)
// module.exports.createOrder = async (req, res) => {
//   try {
//     const clientId = req.user.id;
//     const { products } = req.body;
//     let totalAmount = 0;
//     let orderItems = [];

//     for (const item of products) {
//       const product = await Product.findById(item.product);
//       if (!product) return res.status(404).json({ message: "Produit non trouvé" });

//       // Vérifie le stock
//       if (item.quantity > product.quantity) {
//         return res.status(400).json({ message: `Stock insuffisant pour le produit ${product.name}` });
//       }

//       // Déduire du stock
//       product.quantity -= item.quantity;
//       await product.save();

//       // Calcul du total
//       totalAmount += product.price * item.quantity;

//       orderItems.push({ product: product._id, quantity: item.quantity });
//     }

//     const newOrder = await Order.create({
//       client: clientId,
//       products: orderItems,
//       totalAmount
//     });

//     res.status(201).json({ message: "Commande créée", order: newOrder });
//   } catch (err) {
//     console.error("Erreur Commande", err);
//     res.status(500).json({ message: "Erreur commande", error: err.message });
//   }
// };


// // ✅ Voir les commandes du client connecté

// // module.exports.getClientOrders = async (req, res) => {
// //   try {
// //     const clientId = req.user.id;
// //     const orders = await Order.find({ client: clientId })
// //       .populate('products.product', 'name price')
// //       .sort({ createdAt: -1 });

// //     res.status(200).json(orders);
// //   } catch (err) {
// //     res.status(500).json({ message: "Erreur récupération commandes", error: err.message });
// //   }
// // };

// module.exports.getClientOrders = async (req, res) => {
//   try {
//     const clientId = req.user.id;
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;
//     const skip = (page - 1) * limit;

//     const total = await Order.countDocuments({ client: clientId });

//     const orders = await Order.find({ client: clientId })
//       .populate('products.product', 'name price')
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit);

//     res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(total / limit),
//       totalOrders: total,
//       orders
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Erreur récupération commandes", error: err.message });
//   }
// };


// // ✅ Voir les commandes reçues par un producteur

// module.exports.getProducerOrders = async (req, res) => {
//   try {
//     const producerId = req.user.id;
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 5;
//     const skip = (page - 1) * limit;

//     const allOrders = await Order.find()
//       .populate('client', 'pseudo email')
//       .populate({
//         path: 'products.product',
//         match: { producer: producerId },
//         select: 'name price producer'
//       })
//       .sort({ createdAt: -1 });

//     const filtered = allOrders.filter(order =>
//       order.products.some(p => p.product !== null)
//     );

//     const total = filtered.length;
//     const paginated = filtered.slice(skip, skip + limit);

//     res.status(200).json({
//       currentPage: page,
//       totalPages: Math.ceil(total / limit),
//       totalOrders: total,
//       orders: paginated
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Erreur récupération commandes", error: err.message });
//   }
// };


// // module.exports.getProducerOrders = async (req, res) => {
// //   try {
// //     const producerId = req.user.id;

// //     const orders = await Order.find()
// //       .populate({
// //         path: 'products.product',
// //         match: { producer: producerId },
// //         select: 'name price'
// //       })
// //       .populate('client', 'pseudo email');

// //     const filtered = orders.filter(order =>
// //       order.products.some(p => p.product !== null)
// //     );

// //     res.status(200).json(filtered);
// //   } catch (err) {
// //     res.status(500).json({ message: "Erreur récupération commandes producteur", error: err.message });
// //   }
// // };


// // ✅ Mettre à jour le statut d’une commande
// module.exports.updateOrderStatus = async (req, res) => {
//   try {
//     const { id } = req.params; // ID de la commande
//     const { status } = req.body; // Nouveau statut

//     const validStatuses = ['en attente', 'validée', 'livrée'];
//     if (!validStatuses.includes(status)) {
//       return res.status(400).json({ message: "Statut invalide." });
//     }

//     const order = await Order.findById(id);
//     if (!order) return res.status(404).json({ message: "Commande non trouvée." });

//     // Vérifier que l'utilisateur connecté est le producteur ou un admin
//     if (req.user.role !== 'admin' && req.user.role !== 'producteur') {
//       return res.status(403).json({ message: "Non autorisé à modifier cette commande." });
//     }

//     order.status = status;
//     await order.save();

//     res.status(200).json({ message: "Statut mis à jour", order });
//   } catch (err) {
//     res.status(500).json({ message: "Erreur serveur", error: err.message });
//   }
// };


const Order = require('../models/orderModel');
const Product = require('../models/productModel');

// ✅ Créer une commande (client)
module.exports.createOrder = async (req, res) => {
  try {
    const clientId = req.user.id;
    const { products } = req.body;
    let totalAmount = 0;
    let orderItems = [];

    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: "Produit non trouvé" });

      // Vérifie le stock
      if (item.quantity > product.quantity) {
        return res.status(400).json({ message: `Stock insuffisant pour le produit ${product.name}` });
      }

      // Déduire du stock
      product.quantity -= item.quantity;
      await product.save();

      // Calcul du total
      totalAmount += product.price * item.quantity;

      orderItems.push({ product: product._id, quantity: item.quantity });
    }

    const newOrder = await Order.create({
      client: clientId,
      products: orderItems,
      totalAmount
    });
    console.log("New Order Created:", newOrder);
    res.status(201).json({ message: "Commande créée", order: newOrder });
  } catch (err) {
    console.error("Erreur Commande", err);
    res.status(500).json({ message: "Erreur commande", error: err.message });
  }
};

// ✅ Voir les commandes du client connecté avec pagination
module.exports.getClientOrders = async (req, res) => {
  try {
    const clientId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    const total = await Order.countDocuments({ client: clientId });

    const orders = await Order.find({ client: clientId })
      .populate('products.product', 'name price')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalOrders: total,
      orders
    });
  } catch (err) {
    res.status(500).json({ message: "Erreur récupération commandes", error: err.message });
  }
};

// ✅ Voir les commandes reçues par un producteur avec pagination
module.exports.getProducerOrders = async (req, res) => {
  try {
    const producerId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 1) * limit;

    // Récupère toutes les commandes avec les produits du producteur et infos client
    const allOrders = await Order.find()
      .populate("client", "pseudo email")
      .populate({
        path: "products.product",
        select: "name price producer",
        match: { producer: producerId },
      })
      .sort({ createdAt: -1 });

    // Filtrer uniquement les commandes contenant au moins un produit du producteur
    const filteredOrders = allOrders.filter(order =>
      order.products.some(item => item.product !== null)
    );

    // Pagination
    const total = filteredOrders.length;
    const paginatedOrders = filteredOrders.slice(skip, skip + limit);

    res.status(200).json({
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalOrders: total,
      orders: paginatedOrders
    });
    console.log("Orders:", paginatedOrders);
  } catch (err) {
    console.error("Erreur lors de la récupération des commandes du producteur:", err);
    res.status(500).json({ message: "Erreur récupération commandes", error: err.message });
  }
};

// ✅ Mettre à jour le statut d’une commande
module.exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params; // ID de la commande
    const { status } = req.body; // Nouveau statut

    const validStatuses = ['en attente', 'validée', 'livrée'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Statut invalide." });
    }

    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Commande non trouvée." });

    // Vérifier que l'utilisateur connecté est le producteur ou un admin
    if (req.user.role !== 'admin' && req.user.role !== 'producteur') {
      return res.status(403).json({ message: "Non autorisé à modifier cette commande." });
    }

    order.status = status;
    await order.save();

    res.status(200).json({ message: "Statut mis à jour", order });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};


// ✅ Annuler une commande (client)
module.exports.cancelOrder = async (req, res) => {
  try {
    const { id } = req.params; // ID de la commande à annuler

    const order = await Order.findById(id).populate('products.product');
    if (!order) return res.status(404).json({ message: "Commande non trouvée." });

    // Vérifie que l'utilisateur connecté est le client qui a passé la commande
    if (req.user.role !== 'client' || order.client.toString() !== req.user.id) {
      return res.status(403).json({ message: "Non autorisé à annuler cette commande." });
    }

    // Vérifie si la commande est déjà livrée
    if (order.status === 'livrée') {
      return res.status(400).json({ message: "Commande déjà livrée, impossible de l'annuler." });
    }

    // Remettre le stock des produits
    for (const item of order.products) {
      const product = await Product.findById(item.product._id);
      if (product) {
        product.quantity += item.quantity;
        await product.save();
      }
    }

    // Mettre à jour le statut de la commande
    order.status = 'annulée';
    await order.save();

    res.status(200).json({ message: "Commande annulée avec succès", order });
  } catch (err) {
    console.error("Erreur annulation commande:", err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

