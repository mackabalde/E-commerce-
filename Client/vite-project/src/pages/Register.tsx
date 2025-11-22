

// import { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";

// function Register() {
//   const { register } = useAuth(); // on suppose que tu as une fonction register dans ton AuthContext
//   const navigate = useNavigate();

//   const [pseudo, setPseudo] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState(""); // valeur par défaut
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await register(pseudo, email, password, role);
//       navigate("/"); // après inscription, redirection vers accueil
//     } catch (err) {
//       setError("Erreur lors de l'inscription. Vérifie tes informations.");
//     }
//   };

//   return (
//     <MainLayout>
//       <div className="flex justify-center items-center h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-2xl shadow-lg w-96"
//       >
//         <h2 className="text-2xl font-bold mb-6 text-center  text-green-600">Inscription</h2>
//         {error && <p className="text-red-500 mb-4">{error}</p>}

//         <input
//           type="text"
//           placeholder="Pseudo"
//           className="w-full p-3 border rounded-xl mb-4 focus:outline-green-600"
//           value={pseudo}
//           onChange={(e) => setPseudo(e.target.value)}
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full p-3 border rounded-xl mb-4 focus:outline-green-600"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Mot de passe"
//           className="w-full p-3 border rounded-xl mb-4 focus:outline-green-600"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <select
//           className="w-full p-3 border rounded-xl mb-4 focus:outline-green-600"
//           value={role}
//           onChange={(e) => setRole(e.target.value)}
//          >
//            <option value="" disabled>
//               -- Sélectionnez votre rôle --
//          </option>
//           <option value="client">Client</option>
//           <option value="producteur">Producteur</option>
//           <option value="admin">Admin</option>
//         </select>

//         <button
//           type="submit"
//           className="w-full bg-green-600 text-white p-3 rounded-xl hover:bg-green-700"
//         >
//           S'inscrire
//         </button>
//       </form>
//     </div>
//     </MainLayout>
//   );
// }

// export default Register;


// amelioration du design

// import { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate, Link } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";

// function Register() {
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     pseudo: "",
//     email: "",
//     password: "",
//     role: "",
//   });
//   const [error, setError] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError("");
    
//     try {
//       await register(formData.pseudo, formData.email, formData.password, formData.role);
//       navigate("/");
//     } catch (err) {
//       setError(err.response?.data?.message || "Erreur lors de l'inscription. Vérifiez vos informations.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <MainLayout>
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-md w-full space-y-8">
//           {/* En-tête */}
//           <div className="text-center">
//             <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
//               Rejoignez <span className="text-green-600">Wondima</span>
//             </h2>
//             <p className="mt-2 text-sm text-gray-600">
//               Créez votre compte et commencez à découvrir des produits locaux exceptionnels
//             </p>
//           </div>

//           {/* Formulaire */}
//           <form onSubmit={handleSubmit} className="mt-8 space-y-6">
//             <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
//               {error && (
//                 <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-lg flex items-center">
//                   <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
//                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
//                   </svg>
//                   <span>{error}</span>
//                 </div>
//               )}

//               <div className="space-y-4">
//                 <div>
//                   <label htmlFor="pseudo" className="block text-sm font-medium text-gray-700 mb-1">
//                     Pseudo
//                   </label>
//                   <input
//                     id="pseudo"
//                     name="pseudo"
//                     type="text"
//                     required
//                     placeholder="Votre nom d'utilisateur"
//                     className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
//                     value={formData.pseudo}
//                     onChange={handleChange}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
//                     Adresse email
//                   </label>
//                   <input
//                     id="email"
//                     name="email"
//                     type="email"
//                     required
//                     placeholder="exemple@email.com"
//                     className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
//                     value={formData.email}
//                     onChange={handleChange}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
//                     Mot de passe
//                   </label>
//                   <input
//                     id="password"
//                     name="password"
//                     type="password"
//                     required
//                     placeholder="Votre mot de passe"
//                     className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
//                     value={formData.password}
//                     onChange={handleChange}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
//                     Je suis
//                   </label>
//                   <select
//                     id="role"
//                     name="role"
//                     required
//                     className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200 appearance-none"
//                     value={formData.role}
//                     onChange={handleChange}
//                   >
//                     <option value="" disabled>Sélectionnez votre rôle</option>
//                     <option value="client">Client</option>
//                     <option value="producteur">Producteur</option>
//                     <option value="admin">Administrateur</option>
//                   </select>
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="group relative w-full flex justify-center py-3 px-4 mt-6 border border-transparent rounded-xl text-white font-medium bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-200 shadow-md hover:shadow-lg"
//               >
//                 {isLoading ? (
//                   <div className="flex items-center">
//                     <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                     </svg>
//                     Inscription en cours...
//                   </div>
//                 ) : (
//                   "Créer mon compte"
//                 )}
//               </button>

//               <div className="mt-6 text-center">
//                 <p className="text-sm text-gray-600">
//                   Vous avez déjà un compte?{" "}
//                   <Link
//                     to="/login"
//                     className="font-medium text-green-600 hover:text-green-500 transition-colors duration-200"
//                   >
//                     Connectez-vous ici
//                   </Link>
//                 </p>
//               </div>
//             </div>
//           </form>
//         </div>
//       </div>
//     </MainLayout>
//   );
// }

// export default Register;


import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    pseudo: "",
    email: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // Nouvel état pour gérer la visibilité du mot de passe

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      await register(formData.pseudo, formData.email, formData.password, formData.role);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription. Vérifiez vos informations.");
    } finally {
      setIsLoading(false);
    }
  };

  // Fonction pour basculer la visibilité du mot de passe
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* En-tête */}
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
              Rejoignez <span className="text-green-600">Demal</span>
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Créez votre compte et commencez à découvrir des produits locaux exceptionnels
            </p>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              {error && (
                <div className="mb-6 p-3 bg-red-50 text-red-700 rounded-lg flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="pseudo" className="block text-sm font-medium text-gray-700 mb-1">
                    Pseudo
                  </label>
                  <input
                    id="pseudo"
                    name="pseudo"
                    type="text"
                    required
                    placeholder="Votre nom d'utilisateur"
                    className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
                    value={formData.pseudo}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Adresse email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="exemple@email.com"
                    className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="relative">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe
                  </label>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Votre mot de passe"
                    className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200 pr-10"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center pt-6"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    )}
                  </button>
                </div>

                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                    Je suis
                  </label>
                  <select
                    id="role"
                    name="role"
                    required
                    className="relative block w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200 appearance-none"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Sélectionnez votre rôle</option>
                    <option value="client">Client</option>
                    <option value="producteur">Producteur</option>
                    <option value="admin">Administrateur</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 mt-6 border border-transparent rounded-xl text-white font-medium bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-200 shadow-md hover:shadow-lg"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Inscription en cours...
                  </div>
                ) : (
                  "Créer mon compte"
                )}
              </button>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Vous avez déjà un compte?{" "}
                  <Link
                    to="/login"
                    className="font-medium text-green-600 hover:text-green-500 transition-colors duration-200"
                  >
                    Connectez-vous ici
                  </Link>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}

export default Register;