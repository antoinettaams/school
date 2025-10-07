import React from 'react';
import { FiHome, FiUsers, FiBook, FiDollarSign, FiBell, FiCalendar, FiFileText } from 'react-icons/fi';

function Sidebar({ ongletActif, setOngletActif, menuReduit, setMenuReduit }) {
  const onglets = [
    { nom: 'Vue d\'ensemble', icone: FiHome, id: 'vue-densemble' }, 
    { nom: 'Utilisateurs', icone: FiUsers, id: 'utilisateurs' },
    { nom: 'Scolarité', icone: FiBook, id: 'scolarite' },
    { nom: 'Finances', icone: FiDollarSign, id: 'finances' },
    { nom: 'Sécurité', icone: FiBell, id: 'securite' },
    { nom: 'Agenda', icone: FiCalendar, id: 'agenda' },
    { nom: 'Rapports', icone: FiFileText, id: 'rapports' },
  ];

  return (
    <div className={`bg-gray-800 text-white h-screen transition-all duration-300 ${menuReduit ? 'w-16' : 'w-64'}`}>
      <div className="p-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-blue-400">Tableau de Bord</h2>
        <button
          onClick={() => setMenuReduit(!menuReduit)}
          className="bg-gray-700 p-2 rounded-full hover:bg-gray-600"
        >
          {menuReduit ? '▶' : '◀'}
        </button>
      </div>
      <nav className="mt-4">
        <ul>
          {onglets.map((onglet) => (
            <li key={onglet.id}>
              <a
                onClick={() => setOngletActif(onglet.id)}
                className={`flex items-center p-4 hover:bg-gray-700 rounded ${ongletActif === onglet.id ? 'bg-gray-700' : ''}`}
              >
                <onglet.icone className="mr-3" />
                <span className={menuReduit ? 'hidden' : 'block'}>{onglet.nom}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;