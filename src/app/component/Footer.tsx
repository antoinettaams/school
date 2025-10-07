import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#ccd8e7] text-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Section 1: Logo et Description */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <svg className="h-8 w-8 text-[#ef3939]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5v-2l-10 5-10-5v2z" />
              </svg>
              <span className="text-xl font-bold font-inter">FormaGest</span>
            </Link>
            <p className="text-sm font-inter text-center md:text-left">
              FormaGest est votre solution complète pour la gestion scolaire, offrant des outils pour gérer les étudiants, les enseignants, les notes, la comptabilité, la communication et la sécurité des données.
            </p>
          </div>

          {/* Section 2: Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold font-inter mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm font-inter">
              <li><Link href="/etudiants" className="hover:text-[#ef3939]">Gestion Étudiants</Link></li>
              <li><Link href="/enseignants" className="hover:text-[#ef3939]">Gestion Enseignants</Link></li>
              <li><Link href="/notes" className="hover:text-[#ef3939]">Notes & Examens</Link></li>
              <li><Link href="/comptabilite" className="hover:text-[#ef3939]">Comptabilité</Link></li>
              <li><Link href="/communication" className="hover:text-[#ef3939]">Communication</Link></li>
              <li><Link href="/securite" className="hover:text-[#ef3939]">Sécurité</Link></li>
            </ul>
          </div>

          {/* Section 3: Légal */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold font-inter mb-4">Légal</h3>
            <ul className="space-y-2 text-sm font-inter">
              <li><Link href="/politique-confidentialite" className="hover:text-[#ef3939]">Politique de confidentialité</Link></li>
              <li><Link href="/conditions-utilisation" className="hover:text-[#ef3939]">Conditions d'utilisation</Link></li>
              <li><Link href="/mentions-legales" className="hover:text-[#ef3939]">Mentions légales</Link></li>
            </ul>
          </div>

          {/* Section 4: Contact & Newsletter */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold font-inter mb-4">Contact & Newsletter</h3>
            <p className="text-sm font-inter mb-2">Email : support@formagest.com</p>
            <p className="text-sm font-inter mb-4">Téléphone : +229 90 00 00 00</p>
            <div className="mb-4 w-full">
              <p className="text-sm font-inter mb-2">Inscrivez-vous à notre newsletter :</p>
              <div className="flex w-full max-w-xs">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 text-sm font-inter border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-[#ef3939]"
                />
                <button className="bg-[#ef3939] text-white px-4 py-2 rounded-r-md hover:bg-[#d32f2f]">
                  S'inscrire
                </button>
              </div>
            </div>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <svg className="h-6 w-6 text-[#ef3939] hover:text-[#d32f2f]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <svg className="h-6 w-6 text-[#ef3939] hover:text-[#d32f2f]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <svg className="h-6 w-6 text-[#ef3939] hover:text-[#d32f2f]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-300 pt-4 text-center">
          <p className="text-sm font-inter">
            © {new Date().getFullYear()} FormaGest. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
