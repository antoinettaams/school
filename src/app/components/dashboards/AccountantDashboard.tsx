'use client';
import { useState, useEffect } from 'react';

export default function AccountantDashboard() {
  const [stats, setStats] = useState({
    monthlyRevenue: 45000,
    unpaidInvoices: 5,
    recentExpenses: 35000,
    accountBalance: 10000,
  });

  useEffect(() => {
    console.log('Chargement des statistiques comptable...');
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tableau de bord Comptable</h1>
      <p className="mb-4">Suivi des finances de l’établissement.</p>
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold">Indicateurs</h3>
        <ul>
          <li>Chiffre d’affaires mensuel : ${stats.monthlyRevenue}</li>
          <li>Factures impayées : {stats.unpaidInvoices}</li>
          <li>Dépenses récentes : ${stats.recentExpenses}</li>
          <li>Solde disponible : ${stats.accountBalance}</li>
        </ul>
      </div>
    </div>
  );
}