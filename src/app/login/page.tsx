'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState('login');
  const [step, setStep] = useState(1); // Étapes : 1 = base, 2 = spécifique
  const [error, setError] = useState('');
  const [role, setRole] = useState('admin');
  const [invitationCode, setInvitationCode] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    surnames: '',
    birthDate: '',
    birthPlace: '',
    address: '',
    phone: '',
    secondaryEmail: '',
    emergencyContact: { name: '', phone: '' },
    matricule: '',
    waveNumber: '',
    schoolYear: '',
    major: '',
    certification: '',
    taughtSubject: '',
    mastery: '',
    hourlyRate: '',
    teachingHours: '',
    experience: '',
    cv: null,
    idDocument: null,
    diploma: null,
    handwrittenRequest: null,
    photo: null,
    certificationDoc: null,
    privacyConsent: false,
  });
  const router = useRouter();

  // Gestion des fichiers téléchargés
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({ ...prev, [name]: files[0] }));
  };

  // Validation étape 1
  const validateStep1 = () => {
    console.log('Validation Step 1 - formData:', formData); // Débogage
    if (!formData.surnames.trim() || !formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      return 'Veuillez remplir tous les champs de base.';
    }
    if (role === 'comptable' && !invitationCode.trim()) {
      return 'Un code d\'invitation est requis pour le rôle de comptable.';
    }
    return '';
  };

  // Validation étape 2
  const validateStep2 = () => {
    if (role === 'etudiant' && !formData.matricule.trim()) return 'Le numéro matricule est requis pour les étudiants.';
    if (role === 'etudiant' && !formData.birthDate.trim()) return 'La date de naissance est requise pour les étudiants.';
    if (role === 'etudiant' && !formData.birthPlace.trim()) return 'Le lieu de naissance est requis pour les étudiants.';
    if (role === 'etudiant' && !formData.address.trim()) return 'L\'adresse complète est requise pour les étudiants.';
    if (role === 'etudiant' && !formData.major.trim()) return 'La filière est requise pour les étudiants.';
    if (role === 'etudiant' && !formData.emergencyContact.name.trim()) return 'Le nom de la personne à contacter est requis.';
    if (role === 'etudiant' && !formData.emergencyContact.phone.trim()) return 'Le téléphone de la personne à contacter est requis.';
    if (!formData.password.trim() || !formData.confirmPassword.trim()) return 'Veuillez remplir les champs mot de passe.';
    if (formData.password !== formData.confirmPassword) return 'Les mots de passe ne correspondent pas.';
    if (role === 'professeur' && !formData.certification.trim()) return 'La certification est requise pour les professeurs.';
    if (role === 'professeur' && !formData.cv) return 'Le CV est requis pour les professeurs.';
    if (role === 'comptable' && !formData.certification.trim()) return 'La certification est requise pour les comptables.';
    if (role === 'comptable' && !formData.certificationDoc) return 'Le document de certification est requis pour les comptables.';
    if (role === 'comptable' && !formData.experience.trim()) return 'L\'expérience est requise pour les comptables.';
    if (!formData.privacyConsent) return 'Veuillez accepter la politique de confidentialité.';
    return '';
  };

  // Soumission login
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Veuillez remplir les champs email et mot de passe.');
      return;
    }
    setError('');
    console.log('Connexion:', { email: formData.email, password: formData.password, role });
    router.push(`/dashboard?role=${role}`);
  };

  // Soumission étape 1 (inscription)
  const handleStep1Submit = (e) => {
    e.preventDefault();
    const validationError = validateStep1();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setStep(2);
    console.log('Données de base soumises:', { name: formData.name, surnames: formData.surnames, email: formData.email, role, invitationCode });
  };

  // Soumission finale (inscription)
  const handleFinalSubmit = (e) => {
    e.preventDefault();
    const validationError = validateStep2();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    console.log('Inscription complète:', formData);
    // Rediriger vers le dashboard après inscription
    router.push(`/dashboard?role=${role}`);
  };

  const handleGoogleLogin = () => {
    console.log('Connexion Google pour:', role);
    router.push(`/dashboard?role=${role}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Rejoins-nous dès maintenant !</h1>
          <div className="mt-2 flex justify-center space-x-4">
            <button
              onClick={() => { setActiveTab('login'); setStep(1); }}
              className={`px-3 py-1 text-sm font-medium ${activeTab === 'login' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
            >
              Connexion
            </button>
            <button
              onClick={() => { setActiveTab('register'); setStep(1); }}
              className={`px-3 py-1 text-sm font-medium ${activeTab === 'register' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-500'}`}
            >
              Inscription
            </button>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <form className="space-y-4" onSubmit={activeTab === 'login' ? handleSubmit : step === 1 ? handleStep1Submit : handleFinalSubmit}>
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            {activeTab === 'login' ? (
              <>
                <div>
                  <label htmlFor="role-login" className="block text-sm font-medium text-gray-700">
                    Rôle
                  </label>
                  <select
                    id="role-login"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                  >
                    <option value="admin">Administrateur</option>
                    <option value="etudiant">Étudiant</option>
                    <option value="professeur">Professeur</option>
                    <option value="comptable" disabled>Comptable (sur invitation)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="email-login" className="block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    id="email-login"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                    placeholder="votre@email.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="password-login" className="block text-sm font-medium text-gray-700">
                    Mot de passe
                  </label>
                  <input
                    id="password-login"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      type="checkbox"
                      className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded"
                    />
                    <label htmlFor="remember-me" className="ml-1 text-gray-700">
                      Se souvenir
                    </label>
                  </div>
                  <Link href="/forgot-password" className="text-gray-900 hover:text-gray-700">
                    Mot de passe oublié ?
                  </Link>
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-800 transition-colors"
                >
                  Se connecter
                </button>
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full bg-white border border-gray-300 text-gray-700 py-1.5 px-3 rounded-md text-sm flex items-center justify-center space-x-2 hover:bg-gray-50"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.1-1.93 3.32-4.78 3.32-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23.94-3.71.94-2.87 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.29-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span>Continuer avec Google</span>
                </button>
              </>
            ) : (
              <>
                <div>
                  <label htmlFor="role-register" className="block text-sm font-medium text-gray-700">
                    Rôle
                  </label>
                  <select
                    id="role-register"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                  >
                    <option value="admin">Administrateur</option>
                    <option value="etudiant">Étudiant</option>
                    <option value="professeur">Professeur</option>
                    <option value="comptable">Comptable (sur invitation)</option>
                  </select>
                  {role === 'comptable' && (
                    <input
                      type="text"
                      placeholder="Code d'invitation"
                      value={invitationCode}
                      onChange={(e) => setInvitationCode(e.target.value)}
                      className="mt-1 block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                      required
                    />
                  )}
                </div>
                {step === 1 && (
                  <div className="bg-gray-50 p-4 rounded-md">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Informations personnelles</h4>
                    <div className="space-y-2">
                      <input
                        placeholder="Prénom(s)"
                        value={formData.surnames}
                        onChange={(e) => setFormData({ ...formData, surnames: e.target.value })}
                        className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                        required
                      />
                      <input
                        placeholder="Nom"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Téléphone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                        required
                      />
                      <button
                        type="submit"
                        className="w-full bg-gray-900 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-800 transition-colors"
                      >
                        Suivant
                      </button>
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div className="space-y-4">
                    {role === 'admin' && (
                      <div className="bg-gray-50 p-4 rounded-md">
                        <h4 className="text-lg font-bold text-gray-900 mb-2">Création des identifiants</h4>
                        <div className="space-y-2">
                          <input
                            type="password"
                            placeholder="Mot de passe (Minimum 8 caractères, avec chiffres et lettres)"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                            required
                          />
                          <input
                            type="password"
                            placeholder="Confirmer le mot de passe"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                            required
                          />
                          <div className="flex items-center">
                            <input
                              id="privacyConsent"
                              type="checkbox"
                              checked={formData.privacyConsent}
                              onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                              className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded"
                              required
                            />
                            <label htmlFor="privacyConsent" className="ml-2 text-sm text-gray-700">
                              J’accepte la{' '}
                              <Link href="/privacy-policy" className="text-gray-900 hover:text-gray-700">
                                politique de confidentialité
                              </Link>
                            </label>
                          </div>
                          <button
                            type="submit"
                            className="w-full bg-gray-900 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-800 transition-colors"
                          >
                            S'inscrire
                          </button>
                          <p className="text-center text-sm text-gray-600">
                            Déjà un compte ?{' '}
                            <button
                              onClick={() => setActiveTab('login')}
                              className="text-gray-900 hover:text-gray-700"
                            >
                              Se connecter
                            </button>
                          </p>
                        </div>
                      </div>
                    )}
                    {role === 'etudiant' && (
                      <>
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Informations étudiant</h4>
                          <div className="space-y-2">
                            <input
                              placeholder="Numéro matricule"
                              value={formData.matricule}
                              onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="date"
                              placeholder="Date de naissance (jj/mm/aaaa)"
                              value={formData.birthDate}
                              onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              placeholder="Lieu de naissance"
                              value={formData.birthPlace}
                              onChange={(e) => setFormData({ ...formData, birthPlace: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              placeholder="Adresse complète"
                              value={formData.address}
                              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <select
                              value={formData.major}
                              onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            >
                              <option value="">Sélectionner une filière</option>
                              <option value="Informatique">Informatique</option>
                              <option value="Génie Civil">Génie Civil</option>
                              <option value="Médecine">Médecine</option>
                            </select>
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Personne à contacter en cas d'urgence</h4>
                          <div className="space-y-2">
                            <input
                              placeholder="Nom complet"
                              value={formData.emergencyContact.name}
                              onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, name: e.target.value } })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="tel"
                              placeholder="Téléphone"
                              value={formData.emergencyContact.phone}
                              onChange={(e) => setFormData({ ...formData, emergencyContact: { ...formData.emergencyContact, phone: e.target.value } })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Création des identifiants</h4>
                          <div className="space-y-2">
                            <input
                              type="password"
                              placeholder="Mot de passe (Minimum 8 caractères, avec chiffres et lettres)"
                              value={formData.password}
                              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="password"
                              placeholder="Confirmer le mot de passe"
                              value={formData.confirmPassword}
                              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <div className="flex items-center">
                              <input
                                id="privacyConsent"
                                type="checkbox"
                                checked={formData.privacyConsent}
                                onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                                className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded"
                                required
                              />
                              <label htmlFor="privacyConsent" className="ml-2 text-sm text-gray-700">
                                J’accepte la{' '}
                                <Link href="/privacy-policy" className="text-gray-900 hover:text-gray-700">
                                  politique de confidentialité
                                </Link>
                              </label>
                            </div>
                            <button
                              type="submit"
                              className="w-full bg-gray-900 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-800 transition-colors"
                            >
                              S'inscrire
                            </button>
                            <p className="text-center text-sm text-gray-600">
                              Déjà un compte ?{' '}
                              <button
                                onClick={() => setActiveTab('login')}
                                className="text-gray-900 hover:text-gray-700"
                              >
                                Se connecter
                              </button>
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                    {role === 'professeur' && (
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Détails spécifiques</h4>
                          <div className="space-y-2">
                            <input
                              placeholder="Certification"
                              value={formData.certification}
                              onChange={(e) => setFormData({ ...formData, certification: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              placeholder="Matière enseignée"
                              value={formData.taughtSubject}
                              onChange={(e) => setFormData({ ...formData, taughtSubject: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              placeholder="Niveau de maîtrise"
                              value={formData.mastery}
                              onChange={(e) => setFormData({ ...formData, mastery: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="number"
                              placeholder="Taux horaire (€)"
                              value={formData.hourlyRate}
                              onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="number"
                              placeholder="Heures d'enseignement par semaine"
                              value={formData.teachingHours}
                              onChange={(e) => setFormData({ ...formData, teachingHours: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              placeholder="Expérience (années)"
                              value={formData.experience}
                              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => document.getElementById('cv').click()}
                              className="w-full bg-white border border-gray-300 text-gray-700 py-1.5 px-3 rounded-md text-sm hover:bg-gray-50 flex items-center justify-center space-x-2"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414a1 1 0 00-.293-.707l-4-4A1 1 0 0010.586 2H6zM8 2v4a1 1 0 001 1h4V2H8z" />
                              </svg>
                              <span>Télécharger CV</span>
                            </button>
                            <input id="cv" name="cv" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
                            <button
                              type="button"
                              onClick={() => document.getElementById('diploma').click()}
                              className="w-full bg-white border border-gray-300 text-gray-700 py-1.5 px-3 rounded-md text-sm hover:bg-gray-50 flex items-center justify-center space-x-2"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414a1 1 0 00-.293-.707l-4-4A1 1 0 0010.586 2H6z" />
                              </svg>
                              <span>Télécharger Diplôme</span>
                            </button>
                            <input id="diploma" name="diploma" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Création des identifiants</h4>
                          <div className="space-y-2">
                            <input
                              type="password"
                              placeholder="Mot de passe (Minimum 8 caractères, avec chiffres et lettres)"
                              value={formData.password}
                              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="password"
                              placeholder="Confirmer le mot de passe"
                              value={formData.confirmPassword}
                              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <div className="flex items-center">
                              <input
                                id="privacyConsent"
                                type="checkbox"
                                checked={formData.privacyConsent}
                                onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                                className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded"
                                required
                              />
                              <label htmlFor="privacyConsent" className="ml-2 text-sm text-gray-700">
                                J’accepte la{' '}
                                <Link href="/privacy-policy" className="text-gray-900 hover:text-gray-700">
                                  politique de confidentialité
                                </Link>
                              </label>
                            </div>
                            <button
                              type="submit"
                              className="w-full bg-gray-900 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-800 transition-colors"
                            >
                              S'inscrire
                            </button>
                            <p className="text-center text-sm text-gray-600">
                              Déjà un compte ?{' '}
                              <button
                                onClick={() => setActiveTab('login')}
                                className="text-gray-900 hover:text-gray-700"
                              >
                                Se connecter
                              </button>
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    {role === 'comptable' && (
                      <div className="space-y-4">
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Détails spécifiques</h4>
                          <div className="space-y-2">
                            <input
                              placeholder="Certification"
                              value={formData.certification}
                              onChange={(e) => setFormData({ ...formData, certification: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              placeholder="Expérience (années)"
                              value={formData.experience}
                              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => document.getElementById('certificationDoc').click()}
                              className="w-full bg-white border border-gray-300 text-gray-700 py-1.5 px-3 rounded-md text-sm hover:bg-gray-50 flex items-center justify-center space-x-2"
                            >
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414a1 1 0 00-.293-.707l-4-4A1 1 0 0010.586 2H6z" />
                              </svg>
                              <span>Télécharger Certification</span>
                            </button>
                            <input id="certificationDoc" name="certificationDoc" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-md">
                          <h4 className="text-lg font-bold text-gray-900 mb-2">Création des identifiants</h4>
                          <div className="space-y-2">
                            <input
                              type="password"
                              placeholder="Mot de passe (Minimum 8 caractères, avec chiffres et lettres)"
                              value={formData.password}
                              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <input
                              type="password"
                              placeholder="Confirmer le mot de passe"
                              value={formData.confirmPassword}
                              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                              className="block w-full px-2 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-gray-900"
                              required
                            />
                            <div className="flex items-center">
                              <input
                                id="privacyConsent"
                                type="checkbox"
                                checked={formData.privacyConsent}
                                onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                                className="h-4 w-4 text-gray-900 focus:ring-gray-900 border-gray-300 rounded"
                                required
                              />
                              <label htmlFor="privacyConsent" className="ml-2 text-sm text-gray-700">
                                J’accepte la{' '}
                                <Link href="/privacy-policy" className="text-gray-900 hover:text-gray-700">
                                  politique de confidentialité
                                </Link>
                              </label>
                            </div>
                            <button
                              type="submit"
                              className="w-full bg-gray-900 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-800 transition-colors"
                            >
                              S'inscrire
                            </button>
                            <p className="text-center text-sm text-gray-600">
                              Déjà un compte ?{' '}
                              <button
                                onClick={() => setActiveTab('login')}
                                className="text-gray-900 hover:text-gray-700"
                              >
                                Se connecter
                              </button>
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {step === 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('login')}
                    className="w-full bg-gray-300 text-white py-1.5 px-3 rounded-md text-sm hover:bg-gray-400 transition-colors"
                  >
                    Retour à la connexion
                  </button>
                )}
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}