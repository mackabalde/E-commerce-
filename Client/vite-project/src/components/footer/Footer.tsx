// function Footer() {
//   return (
//     <footer className="bg-gray-800 text-white p-4 text-center">
//       © 2025 Wondima - Tous droits réservés
//     </footer>
//   );
// }

// export default Footer;

// amelioration du design

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-800 to-emerald-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <span className="bg-white text-green-800 rounded-lg p-1 mr-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </span>
              Demal
            </h3>
            <p className="text-green-100 mb-4 max-w-md">
              Plateforme de connexion directe entre producteurs agricoles guinéens et consommateurs. 
              Fraîcheur, qualité et équité au service de votre alimentation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-green-200 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                </svg>
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10 5.523 0 10-4.477 10-10 0-5.523-4.477-10-10-10zm-1.5 14.5H7.5v-9h3v9zm-1.5-10c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm7.5 10h-3v-5.25c0-.825-.675-1.5-1.5-1.5s-1.5.675-1.5 1.5v5.25h-3v-9h3v1.5c.45-.675 1.275-1.125 2.25-1.125 1.8 0 3.25 1.575 3.25 3.375v5.25z"/>
                </svg>
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10 5.523 0 10-4.477 10-10 0-5.523-4.477-10-10-10zm5.5 8.5c0 .275-.225.5-.5.5s-.5-.225-.5-.5.225-.5.5-.5.5.225.5.5zm-4.5 0c0 .275-.225.5-.5.5s-.5-.225-.5-.5.225-.5.5-.5.5.225.5.5zm-4.5 0c0 .275-.225.5-.5.5s-.5-.225-.5-.5.225-.5.5-.5.5.225.5.5zm2.5 7c-2.75 0-5-2.25-5-5h2c0 1.65 1.35 3 3 3s3-1.35 3-3h2c0 2.75-2.25 5-5 5z"/>
                </svg>
              </a>
              <a href="#" className="text-green-200 hover:text-white transition-colors duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10 5.523 0 10-4.477 10-10 0-5.523-4.477-10-10-10zm-2 15v-5H7v-2h3V7h2v3h3v2h-3v5h-2z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-green-700 pb-2">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-green-200 hover:text-white transition-colors duration-200">Accueil</a></li>
              <li><a href="/about" className="text-green-200 hover:text-white transition-colors duration-200">À propos</a></li>
              <li><a href="/products" className="text-green-200 hover:text-white transition-colors duration-200">Produits</a></li>
              <li><a href="/contact" className="text-green-200 hover:text-white transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-green-700 pb-2">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span className="text-green-100">contact@demal.com</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span className="text-green-100">+224 621 000 001</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span className="text-green-100">Conakry, Guinée</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-green-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-green-200 text-sm">
            © 2025 Demal. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-green-200 hover:text-white text-sm transition-colors duration-200">Mentions légales</a>
            <a href="#" className="text-green-200 hover:text-white text-sm transition-colors duration-200">Politique de confidentialité</a>
            <a href="#" className="text-green-200 hover:text-white text-sm transition-colors duration-200">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;