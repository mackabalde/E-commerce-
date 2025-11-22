


// export default function Home() {
//   return (
//     <div className="space-y-16">
//       {/* Section Hero */}
//       <section className="bg-green-600 text-white py-20 px-6 text-center">
//         <h1 className="text-4xl md:text-5xl font-bold">
//            Bienvenue sur Wondima
//         </h1>
//         <p className="mt-4 text-lg md:text-xl">
//           La plateforme qui connecte les producteurs guinéens et les consommateurs
//         </p>
//         <div className="mt-6 flex justify-center gap-4">
//           <a
//             href="/produits"
//             className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100"
//           >
//             Voir les produits
//           </a>
//           <a
//             href="/register"
//             className="bg-green-800 px-6 py-3 rounded-lg font-semibold shadow hover:bg-green-700"
//           >
//             Rejoindre Wondima
//           </a>
//         </div>
//       </section>

//       {/* Section Produits en avant */}
//       <section className="px-6">
//         <h2 className="text-2xl font-bold mb-6 text-gray-800">
//           Produits populaires
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* Carte produit */}
//           <div className="bg-white shadow rounded-lg p-4 text-center">
//             <img
//               src="https://via.placeholder.com/150"
//               alt="Tomates fraîches"
//               className="w-full h-40 object-cover rounded-md mb-4"
//             />
//             <h3 className="font-semibold">Tomates fraîches</h3>
//             <p className="text-green-600 font-bold">5 000 GNF / kg</p>
//           </div>

//           <div className="bg-white shadow rounded-lg p-4 text-center">
//             <img
//               src="https://via.placeholder.com/150"
//               alt="Manioc"
//               className="w-full h-40 object-cover rounded-md mb-4"
//             />
//             <h3 className="font-semibold">Manioc</h3>
//             <p className="text-green-600 font-bold">3 000 GNF / kg</p>
//           </div>

//           <div className="bg-white shadow rounded-lg p-4 text-center">
//             <img
//               src="https://via.placeholder.com/150"
//               alt="Mangues"
//               className="w-full h-40 object-cover rounded-md mb-4"
//             />
//             <h3 className="font-semibold">Mangues</h3>
//             <p className="text-green-600 font-bold">10 000 GNF / tas</p>
//           </div>
//         </div>
//       </section>

//       {/* Section Impact */}
//       <section className="bg-gray-100 py-12 px-6 text-center">
//         <h2 className="text-2xl font-bold mb-6 text-gray-800">
//           Impact social
//         </h2>
//         <p className="max-w-2xl mx-auto text-gray-600">
//           Wondima aide les agriculteurs à mieux valoriser leurs produits,
//           réduit les intermédiaires et rend les produits frais accessibles
//           aux consommateurs urbains.
//         </p>
//       </section>
//     </div>
//   );
// }

// import MainLayout from "../layouts/MainLayout";
// import Hero from "../assets/images/pexels-anush-1229356.jpg";

// function Home() {
//   return (
//     <MainLayout>
//       <section className="h-[80vh] flex flex-col justify-center items-center bg-cover bg-center" 
//                style={{ backgroundImage: `url(${Hero})` }}>
//         <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
//           Bienvenue sur Wondima
//         </h1>
//         <p className="text-lg md:text-2xl text-white mt-4">
//           Connectons les producteurs et les consommateurs guinéens
//         </p>
//       </section>
//     </MainLayout>
//   );
// }

// export default Home;


// amelioration du design

import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import Hero from "../assets/images/Fond-Ecran.jpg";
import { Link } from "react-router-dom";

function Home() {
  const [currentFeature, setCurrentFeature] = useState(0);
  
  const features = [
    {
      title: "Produits Frais",
      description: "Des produits agricoles frais directement des fermes locales",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
        </svg>
      )
    },
    {
      title: "Circuit Court",
      description: "Réduction des intermédiaires pour des prix justes",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
      )
    },
    {
      title: "Économie Locale",
      description: "Soutien aux producteurs et à l'économie guinéenne",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
          style={{ backgroundImage: `url(${Hero})` }}
        >
          <div className="absolute inset-0 bg-opacity-50">
       
          </div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
            Bienvenue sur <span className="text-green-400">Demal</span>
          </h1>
          <p className="text-xl text-bold md:text-2xl lg:text-3xl mb-8 animate-fade-in-up delay-200">
            La plateforme qui connecte directement les producteurs agricoles guinéens avec les consommateurs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
            <Link
              to="/products"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Découvrir les produits
            </Link>
            <Link
              to="/about"
              className="border-2 border-white hover:border-green-400 text-white hover:text-green-400 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              En savoir plus
            </Link>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
              Pourquoi choisir Demal ?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Une expérience unique qui bénéficie à tous les acteurs de la chaîne alimentaire
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-green-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">500+</div>
                <div className="text-gray-600">Producteurs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">10K+</div>
                <div className="text-gray-600">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">100+</div>
                <div className="text-gray-600">Produits locaux</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">98%</div>
                <div className="text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à rejoindre l'aventure Demal ?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Inscrivez-vous dès maintenant et bénéficiez de produits frais directement des producteurs locaux
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-green-800 hover:bg-green-100 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Créer un compte
            </Link>
            <Link
              to="/about"
              className="border-2 border-white hover:bg-white hover:text-green-800 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Découvrir notre histoire
            </Link>
          </div>
        </div>
      </section>

      {/* Animation Styles */}
  <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0) translateX(-50%);
          }
          40% {
            transform: translateY(-30px) translateX(-50%);
          }
          60% {
            transform: translateY(-15px) translateX(-50%);
          }
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
      `}</style>
    </MainLayout>
  );
}

export default Home;
