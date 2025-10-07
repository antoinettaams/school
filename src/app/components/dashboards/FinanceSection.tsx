import React, { useState } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

function FinanceSection({ finances: initialFinances }) {
  const [finances, setFinances] = useState(initialFinances);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newFinance, setNewFinance] = useState({ type: 'Revenu', amount: '', description: '' });

  const handleAddFinance = (e) => {
    e.preventDefault();
    setFinances([...finances, { ...newFinance, id: Date.now(), date: new Date().toISOString().split('T')[0] }]);
    setNewFinance({ type: 'Revenu', amount: '', description: '' });
    setIsModalOpen(false);
  };

  const handleDeleteFinance = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette entrée ?')) {
      setFinances(finances.filter((finance) => finance.id !== id));
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Gestion Financière</h3>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 flex items-center">
          <FiPlus className="mr-1" /> Nouvelle Entrée
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {finances.map((finance) => (
              <tr key={finance.id}>
                <td className="px-4 py-2 whitespace-nowrap">{finance.type}</td>
                <td className="px-4 py-2 whitespace-nowrap">{finance.amount} €</td>
                <td className="px-4 py-2 whitespace-nowrap">{finance.description}</td>
                <td className="px-4 py-2 whitespace-nowrap">{finance.date}</td>
                <td className="px-4 py-2 whitespace-nowrap">
                  <button onClick={() => handleDeleteFinance(finance.id)} className="text-red-600 hover:text-red-900">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-medium mb-2">Nouvelle Entrée Financière</h3>
            <form onSubmit={handleAddFinance}>
              <select value={newFinance.type} onChange={(e) => setNewFinance({ ...newFinance, type: e.target.value })} className="w-full p-2 border border-gray-300 rounded mb-2">
                <option value="Revenu">Revenu</option>
                <option value="Dépense">Dépense</option>
              </select>
              <input type="number" value={newFinance.amount} onChange={(e) => setNewFinance({ ...newFinance, amount: e.target.value })} placeholder="Montant" className="w-full p-2 border border-gray-300 rounded mb-2" required />
              <input type="text" value={newFinance.description} onChange={(e) => setNewFinance({ ...newFinance, description: e.target.value })} placeholder="Description" className="w-full p-2 border border-gray-300 rounded mb-2" required />
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Ajouter</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default FinanceSection;