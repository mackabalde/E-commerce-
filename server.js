const express = require('express');

const dotenv = require('dotenv').config({ path: './config/.env' }); 
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const commandesRoutes = require('./routes/orderRoutes');
const cartRoute = require('./routes/cartRoutes');
const adminRoute = require('./routes/adminRoutes');
const cookieParser = require('cookie-parser');
const path = require("path");


const cors = require('cors');
const app = express();
const corsOptions = {
  origin: process.env.CLIENT_URL,
  credentials: true,
  allowedHeaders: ['Content-Type','sessionId', 'Authorization'],
  exposedHeaders: ['sessionId'],
  methods: ['GET', 'POST', 'PUT', 'DELETE','HEAD','PATCH'],
  preflightContinue: false,
};
app.use(cors(corsOptions));

// Connexion à MongoDB
connectDB();


// Middleware pour parser le JSON
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/commandes', commandesRoutes);
// Rendre les images accessibles
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Utilisation des routes
app.use('/api/cart', cartRoute);
app.use('/api/admin', adminRoute);

// Lancement du serveur
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Serveur lancé sur le port ${PORT}`));
