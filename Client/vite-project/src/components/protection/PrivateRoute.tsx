// import { useContext } from "react";
// import { Navigate } from "react-router-dom";
// import  {AuthContext}  from "../../context/AuthContext";

// export const PrivateRoute = ({ children }) => {
//   const { user, loadingAuth } = useContext(AuthContext);

//   if (loadingAuth) return <p>Chargement...</p>; // affiche un loader tant que l'auth est vérifiée

//   return user ? children : <Navigate to="/login" />; // si connecté, on affiche la page, sinon redirection vers login
// };

import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function PrivateRoute({ children }) {
  const { token } = useAuth();

  // si pas de token => redirection vers login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default PrivateRoute;
