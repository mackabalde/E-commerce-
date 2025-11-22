// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Acceuil.js";
// import Produits from "./pages/Produits.jsx";
// import ProduitDetail from "./pages/ProduitDetail.jsx";
// import CartPage from "./pages/Panier.jsx";
// import Register from "./pages/Register.jsx";
// import Login from "./pages/Login.jsx";
// import Dashboard from "./dashboard/Dashboard.jsx";
// import { PrivateRoute } from "./components/protection/ProtectRoute.jsx";
// import PublicLayout from "./layouts/PublicLayout.jsx";
// import CheckoutPage from "./pages/CheckoutPage.jsx";

// function App() {
//   return (
//     <Routes>
//       {/* Public */}
//       <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
//       <Route path="/produits" element={<PublicLayout><Produits /></PublicLayout>} />
//       <Route path="/produits/:id" element={<PublicLayout><ProduitDetail /></PublicLayout>} />
//       <Route path="/panier" element={<PublicLayout><CartPage /></PublicLayout>} />
//       <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />
//       <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
//       <Route path="/checkout" element={<PublicLayout><CheckoutPage /></PublicLayout>} />
//       {/* Privé */}
//       <Route
//         path="/dashboard"
//         element={
//           <PrivateRoute>
//             <PublicLayout>
//               <Dashboard />
//             </PublicLayout>
//           </PrivateRoute>
//         }
//       />
//     </Routes>
//   );
// }

// export default App;


import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./components/protection/PrivateRoute";
import Checkout from "./pages/CheckoutPage";
import AdminDashboard from "./pages/DashboardAdmin";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Products from "./pages/Produits";
import Register from "./pages/Register";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";
import CardProduct from "./components/cardProduct/CardProduct";
import DashboardProducteur from "./pages/DashboardProducteur";
import DashboardClient from "./pages/DashboardClient";


const App = () => {
  return (
    <Routes>
      {/* accessibles à tout le monde */}
      <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/products/:id" element={<ProductDetail />} />
  <Route path="/about" element={<About />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  {/* protégées */}
  <Route path="/cart" element={
    <PrivateRoute>
      <CardProduct />
    </PrivateRoute>
  } />
  
  {/* <Route path="/dashboard" element={
    <PrivateRoute>
      <Dashboard />
    </PrivateRoute>
  } /> */}
  <Route path="/checkout" element={
  <PrivateRoute>
    <Checkout />
  </PrivateRoute>
} />
<Route path="/dashboard/admin" element={
  <PrivateRoute role="admin">
    <AdminDashboard />
  </PrivateRoute>
} />
 <Route
        path="/dashboard/client"
        element={
          <PrivateRoute role="client">
            <DashboardClient />
          </PrivateRoute>
        }
      />
      <Route
        path="/dashboard/producteur"
        element={
          <PrivateRoute role="producteur">
            <DashboardProducteur />
          </PrivateRoute>
        }
      />
</Routes>
)};

export default App;
