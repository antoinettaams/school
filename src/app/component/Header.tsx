'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setActiveDropdown(null);
  };

  return (
    <header className="bg-[#ccd8e7] shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo et nom du site - Toujours visible */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2">
              <svg className="h-8 w-8 text-[#ef3939]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5v-2l-10 5-10-5v2z" />
              </svg>
              <span className="text-xl font-bold text-gray-900">FormaGest</span>
            </Link>
          </div>

          {/* Navigation desktop et tablette - Affichée à partir de md (768px) */}
          <nav className="hidden md:flex items-center space-x-6">
            {/* Étudiants */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('etudiants')}
                className="flex items-center space-x-1 text-gray-700 hover:text-[#698EC6] transition-colors text-sm font-medium"
                aria-expanded={activeDropdown === 'etudiants'}
                aria-controls="etudiants-dropdown"
              >
                <span>Étudiants</span>
                <svg
                  className={`w-4 h-4 transition-transform ${activeDropdown === 'etudiants' ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {activeDropdown === 'etudiants' && (
                <div
                  id="etudiants-dropdown"
                  className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-100"
                >
                  <Link href="/etudiants/ajouter" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={() => setActiveDropdown(null)}>
                    Ajouter étudiant
                  </Link>
                  <Link href="/etudiants/liste" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={() => setActiveDropdown(null)}>
                    Liste des étudiants
                  </Link>
                  <Link href="/etudiants/profils" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={() => setActiveDropdown(null)}>
                    Profils
                  </Link>
                </div>
              )}
            </div>

            {/* Enseignants */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('enseignants')}
                className="flex items-center space-x-1 text-gray-700 hover:text-[#698EC6] transition-colors text-sm font-medium"
                aria-expanded={activeDropdown === 'enseignants'}
                aria-controls="enseignants-dropdown"
              >
                <span>Enseignants</span>
                <svg
                  className={`w-4 h-4 transition-transform ${activeDropdown === 'enseignants' ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {activeDropdown === 'enseignants' && (
                <div
                  id="enseignants-dropdown"
                  className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-100"
                >
                  <Link href="/enseignants/ajouter" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={() => setActiveDropdown(null)}>
                    Ajouter enseignant
                  </Link>
                  <Link href="/enseignants/liste" className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={() => setActiveDropdown(null)}>
                    Liste des enseignants
                  </Link>
                </div>
              )}
            </div>

            {/* Autres liens - Visibles à partir de md */}
            <Link href="/notes" className="text-gray-700 hover:text-[#698EC6] transition-colors text-sm font-medium">
              Notes & Examens
            </Link>
            <Link href="/comptabilite" className="text-gray-700 hover:text-[#698EC6] transition-colors text-sm font-medium">
              Comptabilité
            </Link>
            <Link href="/communication" className="text-gray-700 hover:text-[#698EC6] transition-colors text-sm font-medium">
              Communication
            </Link>
          </nav>

          {/* Bouton connexion et menu mobile */}
          <div className="flex items-center space-x-4">
            <Link
              href="login"
              className="bg-[#EF3939] text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors text-sm font-medium hidden md:block"
            >
              Connexion
            </Link>
            <button
              className="md:hidden text-gray-700 focus:outline-none"
              onClick={toggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile avec sous-menus - Affiché jusqu'à md (767px) */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white pb-3 space-y-1">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Étudiants */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('etudiants')}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#EF3939] hover:bg-gray-50 flex justify-between items-center"
                  aria-expanded={activeDropdown === 'etudiants'}
                  aria-controls="mobile-etudiants-dropdown"
                >
                  Étudiants
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === 'etudiants' ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === 'etudiants' && (
                  <div
                    id="mobile-etudiants-dropdown"
                    className="pl-4 space-y-1"
                  >
                    <Link href="/etudiants/ajouter" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={toggleMobileMenu}>
                      Ajouter étudiant
                    </Link>
                    <Link href="/etudiants/liste" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={toggleMobileMenu}>
                      Liste des étudiants
                    </Link>
                    <Link href="/etudiants/profils" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={toggleMobileMenu}>
                      Profils
                    </Link>
                  </div>
                )}
              </div>

              {/* Enseignants */}
              <div className="relative">
                <button
                  onClick={() => toggleDropdown('enseignants')}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#EF3939] hover:bg-gray-50 flex justify-between items-center"
                  aria-expanded={activeDropdown === 'enseignants'}
                  aria-controls="mobile-enseignants-dropdown"
                >
                  Enseignants
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === 'enseignants' ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === 'enseignants' && (
                  <div
                    id="mobile-enseignants-dropdown"
                    className="pl-4 space-y-1"
                  >
                    <Link href="/enseignants/ajouter" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={toggleMobileMenu}>
                      Ajouter enseignant
                    </Link>
                    <Link href="/enseignants/liste" className="block px-3 py-2 text-sm text-gray-700 hover:bg-[#f8f9fa]" onClick={toggleMobileMenu}>
                      Liste des enseignants
                    </Link>
                  </div>
                )}
              </div>

              {/* Autres liens */}
              <Link
                href="/notes"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#EF3939] hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Notes & Examens
              </Link>
              <Link
                href="/comptabilite"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#EF3939] hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Comptabilité
              </Link>
              <Link
                href="/communication"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#EF3939] hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Communication
              </Link>
              <Link
                href="/connexion"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-[#EF3939] hover:bg-gray-50"
                onClick={toggleMobileMenu}
              >
                Connexion
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}