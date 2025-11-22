const Product = require('../models/productModel');
const mongoose = require('mongoose');

//  Créer un produit (producteur)
module.exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, quantity ,category,} = req.body;
    const producerId = req.user.id;

     // Image uploadée via Multer
    const imageUrl = req.file ? `/uploads/products/${req.file.filename}` : null;
    const product = await Product.create({
      name,
      description,
      price,
      quantity,
      category,
       imageUrl,
      producer: producerId
    });

    res.status(201).json({ message: "Produit créé", product });
  } catch (err) {
    console.error("Erreur lors de la création du produit:", err);
    res.status(500).json({ message: "Erreur création produit", error: err.message });
  }
};

//  Lister tous les produits (public)
module.exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('producer', 'pseudo email');
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Erreur récupération produits", error: err.message });
  }
};

//  Voir un seul produit (public)
module.exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('producer', 'pseudo email');
    if (!product) return res.status(404).json({ message: "Produit non trouvé" });
    res.status(200).json(product);
  } catch (err) {
    console.error("Erreur lors de la récupération du produit:", err);
    res.status(500).json({ message: "Erreur", error: err.message });
  }
};

//  Modifier un produit (producteur uniquement)
module.exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Produit introuvable" });

    if (product.producer.toString() !== req.user.id) {
      return res.status(403).json({ message: "Non autorisé" });
    }

    Object.assign(product, req.body);
    await product.save();

    res.status(200).json({ message: "Produit modifié", product });
  } catch (err) {
    console.error("Erreur lors de la modification du produit:", err);
    res.status(500).json({ message: "Erreur modification", error: err.message });
  }
};

//  Supprimer un produit (producteur uniquement)
module.exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Produit introuvable" });

    if (product.producer.toString() !== req.user.id) {
      return res.status(403).json({ message: "Non autorisé" });
    }

    await product.deleteOne();
    res.status(200).json({ message: "Produit supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur suppression", error: err.message });
  }
};

//  Récupérer les produits du producteur connecté
module.exports.getMyProducts = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "ID utilisateur invalide" });
    }

    const products = await Product.find({ producer: userId });

    res.status(200).json(products);
  } catch (err) {
    console.error("Erreur lors de la récupération des produits du producteur:", err);
    res.status(500).json({ message: "Erreur récupération produits", error: err.message });
  }
};
