
// import { useAuth } from "../../context/AuthContext";

// function Navbar() {
//   const { user, logout } = useAuth();

//   return (
//     <nav className="flex justify-between items-center p-4 bg-green-600 text-white">
//       <ul className="flex gap-6">
//         <li><a href="/">Accueil</a></li>
//         <li><a href="/about">À propos</a></li>
//         <li><a href="/products">Produits</a></li>
//         {user?.role === "client" && (
//           <li><a href="/dashboard/client">Mon espace</a></li>
//         )}
//         {user?.role === "producteur" && (
//           <li><a href="/dashboard/producteur">Tableau de bord</a></li>
//         )}
//         {user?.role === "admin" && (
//           <li><a href="/dashboard/admin">Admin</a></li>
//         )}
//       </ul>

//       <div className="flex gap-4">
//         {user ? (
//           <button
//             onClick={logout}
//             className="bg-white text-green-600 px-4 py-2 rounded-xl"
//           >
//             Déconnexion
//           </button>
//         ) : (
//           <>
//             <a
//               href="/login"
//               className="bg-white text-green-600 px-4 py-2 rounded-xl"
//             >
//               Connexion
//             </a>
//             <a
//               href="/register"
//               className="bg-white text-green-600 px-4 py-2 rounded-xl"
//             >
//               Inscription
//             </a>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// amelioration du design

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="bg-white shadow-lg border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo et liens principaux */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-bold text-green-700">Demal</span>
              </Link>
              
              {/* Navigation desktop */}
              <div className="hidden md:ml-8 md:flex md:items-center md:space-x-6">
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                    isActiveLink("/") 
                    ? "text-green-700 bg-green-50" 
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  Accueil
                </Link>
                
                <Link
                  to="/about"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                    isActiveLink("/about") 
                    ? "text-green-700 bg-green-50" 
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  À propos
                </Link>
                
                <Link
                  to="/products"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                    isActiveLink("/products") 
                    ? "text-green-700 bg-green-50" 
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                >
                  Produits
                </Link>
                
                {user?.role === "client" && (
                  <Link
                    to="/dashboard/client"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                      isActiveLink("/dashboard/client") 
                      ? "text-green-700 bg-green-50" 
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                    }`}
                  >
                    Mon espace
                  </Link>
                )}
                
                {user?.role === "producteur" && (
                  <Link
                    to="/dashboard/producteur"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                      isActiveLink("/dashboard/producteur") 
                      ? "text-green-700 bg-green-50" 
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                    }`}
                  >
                    Tableau de bord
                  </Link>
                )}
                
                {user?.role === "admin" && (
                  <Link
                    to="/dashboard/admin"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ${
                      isActiveLink("/dashboard/admin") 
                      ? "text-green-700 bg-green-50" 
                      : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                    }`}
                  >
                    Administration
                  </Link>
                )}
              </div>
            </div>

            {/* Actions utilisateur desktop */}
            <div className="hidden md:flex md:items-center md:space-x-3">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-700">
                    Bonjour, <span className="font-medium">{user.pseudo}</span>
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-white text-green-600 border border-green-600 px-4 py-2 rounded-xl hover:bg-green-600 hover:text-white transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="text-green-600 border border-green-600 px-4 py-2 rounded-xl hover:bg-green-600 hover:text-white transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  >
                    Connexion
                  </Link>
                  <Link
                    to="/register"
                    className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 shadow-md hover:shadow-lg"
                  >
                    Inscription
                  </Link>
                </div>
              )}
            </div>

            {/* Bouton menu mobile */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-green-700 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-expanded="false"
              >
                <span className="sr-only">Ouvrir le menu</span>
                {!isMobileMenuOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Menu mobile */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                to="/"
                className={`block px-3 py-2 rounded-md text-base font-medium transition duration-200 ${
                  isActiveLink("/") 
                  ? "text-green-700 bg-green-50" 
                  : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Accueil
              </Link>
              
              <Link
                to="/about"
                className={`block px-3 py-2 rounded-md text-base font-medium transition duration-200 ${
                  isActiveLink("/about") 
                  ? "text-green-700 bg-green-50" 
                  : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                À propos
              </Link>
              
              <Link
                to="/products"
                className={`block px-3 py-2 rounded-md text-base font-medium transition duration-200 ${
                  isActiveLink("/products") 
                  ? "text-green-700 bg-green-50" 
                  : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Produits
              </Link>
              
              {user?.role === "client" && (
                <Link
                  to="/dashboard/client"
                  className={`block px-3 py-2 rounded-md text-base font-medium transition duration-200 ${
                    isActiveLink("/dashboard/client") 
                    ? "text-green-700 bg-green-50" 
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Mon espace 
                </Link>
              )}
              
              {user?.role === "producteur" && (
                <Link
                  to="/dashboard/producteur"
                  className={`block px-3 py-2 rounded-md text-base font-medium transition duration-200 ${
                    isActiveLink("/dashboard/producteur") 
                    ? "text-green-700 bg-green-50" 
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Tableau de bord
                </Link>
              )}
              
              {user?.role === "admin" && (
                <Link
                  to="/dashboard/admin"
                  className={`block px-3 py-2 rounded-md text-base font-medium transition duration-200 ${
                    isActiveLink("/dashboard/admin") 
                    ? "text-green-700 bg-green-50" 
                    : "text-gray-600 hover:text-green-700 hover:bg-green-50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Administration
                </Link>
              )}
              
              <div className="pt-4 pb-3 border-t border-gray-200">
                {user ? (
                  <div className="flex items-center px-3 py-2">
                    <div className="text-sm">
                      <p className="text-gray-800 font-medium">Connecté en tant que</p>
                      <p className="text-green-700 truncate">{user.pseudo}</p>
                    </div>
                    <div className="ml-auto">
                      <button
                        onClick={handleLogout}
                        className="bg-white text-green-600 border border-green-600 px-4 py-2 rounded-xl hover:bg-green-600 hover:text-white transition duration-200"
                      >
                        Déconnexion
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 px-3 py-2">
                    <Link
                      to="/login"
                      className="text-center text-green-600 border border-green-600 px-4 py-2 rounded-xl hover:bg-green-600 hover:text-white transition duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Connexion
                    </Link>
                    <Link
                      to="/register"
                      className="text-center bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Inscription
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
