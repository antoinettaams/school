import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

function DashboardHeader({ ongletActif, indicateurs }) {
  const handleAlertClick = () => {
    const alertsSection = document.getElementById('alerts-section');
    if (alertsSection) {
      alertsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white shadow-sm p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800">
          {ongletActif === 'accueil' && 'Tableau de bord'}
          {ongletActif === 'utilisateurs' && 'Gestion des utilisateurs'}
          {ongletActif === 'scolarite' && 'Suivi scolaire'}
          {ongletActif === 'finances' && 'Gestion financière'}
          {ongletActif === 'securite' && 'Sécurité'}
          {ongletActif === 'agenda' && 'Calendrier'}
        </h2>
        <div className="flex items-center space-x-4">
          <button onClick={handleAlertClick} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 relative">
            <FiAlertTriangle size={20} className="text-gray-600" />
            {indicateurs.alertes > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {indicateurs.alertes}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;