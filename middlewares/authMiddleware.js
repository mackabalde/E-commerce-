const jwt = require("jsonwebtoken");
const User = require('../models/userModel');

// module.exports.requireAuth = (req, res, next) => {
//   // ✅ On accepte le token soit dans les cookies, soit dans les headers
//   const token =
//     req.cookies.jwt || req.headers.authorization?.split(" ")[1];

//   if (!token) return res.status(401).json({ message: "Non autorisé, token manquant" });

//   jwt.verify(token, process.env.TOKEN_SECRET, (err, decodedToken) => {
//     if (err) {
//       return res.status(401).json({ message: "Token invalide" });
//     } else {
//       // console.log(" Token décodé :", decodedToken);
//       req.user = { id: decodedToken.id, role: decodedToken.role }; // ✅ toujours id + role
//       next();
//     }
//   });
// };

// middlewares/requireAuth.js


module.exports.requireAuth = (req, res, next) => {
  // 🔐 Token JWT depuis cookie ou Authorization header
  const token = req.cookies.jwt || req.headers.authorization?.split(" ")[1];

  // 🚫 Aucun token trouvé
  if (!token) {
    return res.status(401).json({ message: "Non autorisé, token manquant" });
  }

  try {
    // ✅ Vérifie et décode le token
    const decodedToken = jwt.verify(token, process.env.TOKEN_SECRET);

    // ✅ Ajoute les infos utilisateur dans req.user
    req.user = {
      id: decodedToken.id,
      role: decodedToken.role,
    };

    next();
  } catch (err) {
    console.error("Erreur vérification token :", err.message);
    return res.status(401).json({ message: "Token invalide ou expiré" });
  }
};





module.exports.checkUserRole = (requiredRole) => {
  return (req, res, next) => {
    // const { role } = req.user;
    // console.log("Rôle reçu :", requiredRole);
        if ( requiredRole == undefined ) {
      // console.log("Accès refusé. Rôle requis :", requiredRole, "mais rôle actuel :", role);
      return res.status(403).json({ message: "Accès refusé. Rôle requis : " + requiredRole });
    }
    next();
  };
};




// module.exports.requireAuth = (req, res, next) => {
//   // 🔍 Récupération du token depuis les cookies ou les headers
//   const token =
//     req.cookies?.jwt || req.headers.authorization?.split(" ")[1];

//   if (!token) {
//     return res.status(401).json({ message: "Non autorisé : token manquant" });
//   }

//   try {
//     // 🔐 Vérification du token avec une seule clé secrète
//     const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

//     // 🧠 Injection complète du payload dans req.user
//     req.user = decodedToken;

//     // 💡 Option : filtrer les infos si tu veux limiter ce qui est exposé
//     // req.user = { id: decodedToken.id, role: decodedToken.role };

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Token invalide ou expiré" });
//   }
// };