


const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Création du token
const createToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role }, // payload = id + rôle
    process.env.TOKEN_SECRET,
    { expiresIn: "3d" } // expiration 3 jours
  );
};

// Inscription
module.exports.register = async (req, res) => {
  try {
    const {pseudo, email, password, role } = req.body;

    // Vérifie si l'email existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création de l'utilisateur
    const user = await User.create({pseudo, email, password: hashedPassword, role });

    // Création du token
    const token = createToken(user);

    // ✅ On renvoie le token dans la réponse JSON (et cookie si tu veux garder)
    res.cookie("jwt", token, { httpOnly: true, maxAge: 3 * 24 * 60 * 60 * 1000 });
    res.status(201).json({
      message: "Utilisateur créé",
      token,
      user: { id: user._id,pseudo: user.pseudo, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error("Erreur inscription:", err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// // Connexion
// module.exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Vérifie si l'utilisateur existe
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Utilisateur non trouvé" });

//     // Vérifie le mot de passe
//     const validPassword = await bcrypt.compare(password, user.password);
//     if (!validPassword) return res.status(400).json({ message: "Mot de passe incorrect" });

//     // Création du token
//     const token = createToken(user);

//     // ✅ On renvoie aussi le token dans le JSON
//     res.cookie("jwt", token, { httpOnly: true, maxAge: 3 * 24 * 60 * 60 * 1000 });
//     res.status(200).json({
//       message: "Connexion réussie",
//       token,
//       user: { id: user._id,pseudo: user.pseudo, email: user.email, role: user.role || "client" }
//     });
//   } catch (err) {
//     console.error("Erreur connexion:", err);
//     res.status(500).json({ message: "Erreur serveur", error: err.message });
//   }
// };

// Connexion
module.exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifie si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Utilisateur non trouvé" });

    // Vérifie le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return res.status(400).json({ message: "Mot de passe incorrect" });

    // ✅ Assure que le rôle est défini
    if (!user.role) {
      user.role = "client";
      await user.save(); // met à jour l'utilisateur dans la BDD
    }

    // Création du token
    const token = createToken(user);

    // On renvoie le token dans un cookie et dans la réponse JSON
    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 jours
    });

    res.status(200).json({
      message: "Connexion réussie",
      token,
      user: {
        id: user._id,
        pseudo: user.pseudo,
        email: user.email,
        role: user.role, // rôle garanti
      },
    });
  } catch (err) {
    console.error("Erreur connexion:", err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};

// Déconnexion
module.exports.logout = (req, res) => {
  res.cookie("jwt", "", { maxAge: 1 }); // on supprime le cookie
  res.status(200).json({ message: "Déconnecté avec succès" });
};


// // Récupérer l'utilisateur connecté
// module.exports.getMe = async (req, res) => {
//   try {
//         if (!req.user) {
//       return res.status(401).json({ message: "Non autorisé" });
//         }
//     // req.user contient id + role grâce à requireAuth
//     const user = await User.findById(req.user.id).select("-password"); // on ne renvoie pas le mot de passe
//     if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

//     res.status(200).json(user); // tu peux faire { user } si tu veux
//   } catch (err) {
//     console.error("Erreur getMe:", err);
//     res.status(500).json({ message: "Erreur serveur", error: err.message });
//   }
// };

