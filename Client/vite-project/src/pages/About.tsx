// import MainLayout from "../layouts/MainLayout";

// // src/pages/About.jsx
// function About() {
//   return (
//    <MainLayout>
//      <div className="p-8 max-w-3xl mx-auto">
//       <h1 className="text-3xl font-bold mb-4 text-green-700">À propos de Wondima</h1>
//       <p className="mb-4">
//         Wondima est une plateforme qui connecte directement les producteurs agricoles guinéens 
//         avec les consommateurs, afin de :
//       </p>
//       <ul className="list-disc pl-6 mb-4">
//         <li>Réduire les intermédiaires</li>
//         <li>Améliorer les revenus des agriculteurs</li>
//         <li>Faciliter l’accès à des produits frais et sains</li>
//         <li>Favoriser la consommation locale</li>
//       </ul>
//       <p>
//         Notre mission est de soutenir l’économie locale et de garantir aux consommateurs 
//         des produits de qualité, tout en renforçant le lien entre les villes et les campagnes.
//       </p>
//     </div>
//    </MainLayout>
//   );
// }

// export default About;



import MainLayout from "../layouts/MainLayout";


function About() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* En-tête avec animation */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
              À propos de <span className="text-green-600">Demal</span>
            </h1>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              La plateforme qui révolutionne l'agriculture locale en Guinée
            </p>
          </div>

          {/* Section principale */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-16 transform transition-all duration-300 hover:shadow-xl">
            <div className="p-8 md:p-12">
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Demal est une plateforme innovante qui connecte directement les producteurs agricoles guinéens 
                avec les consommateurs, créant ainsi un écosystème bénéfique pour tous.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-green-800">Réduction des intermédiaires</h3>
                    <p className="text-gray-600">Suppression des chaînes d'approvisionnement longues et coûteuses</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-green-800">Revenus améliorés</h3>
                    <p className="text-gray-600">Les agriculteurs obtiennent une rémunération plus juste pour leur travail</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-green-800">Accès facilité</h3>
                    <p className="text-gray-600">Des produits frais et sains accessibles à tous les consommateurs</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-3 rounded-full mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-green-800">Consommation locale</h3>
                    <p className="text-gray-600">Favoriser l'économie circulaire et les produits de proximité</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-600">
                <p className="text-lg italic text-green-900">
                  "Notre mission est de soutenir l'économie locale et de garantir aux consommateurs 
                  des produits de qualité, tout en renforçant le lien entre les villes et les campagnes."
                </p>
              </div>
            </div>
          </div>
          
          {/* Section valeurs */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-green-800 mb-12">Nos valeurs</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-green-800">Transparence</h3>
                <p className="text-gray-600">Des transactions claires et une traçabilité complète des produits</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-green-800">Solidarité</h3>
                <p className="text-gray-600">Soutien mutuel entre producteurs et consommateurs pour une communauté plus forte</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-green-800">Innovation</h3>
                <p className="text-gray-600">Utilisation de la technologie pour moderniser l'agriculture traditionnelle</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Styles d'animation */}
  <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </MainLayout>
  );
}

export default About;