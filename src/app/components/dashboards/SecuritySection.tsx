import React, { useState } from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

function SecuritySection({ alerts: initialAlerts, onUpdateAlerts }) {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAlert, setNewAlert] = useState({ message: '', date: '' });

  const handleAddAlert = (e) => {
    e.preventDefault();
    const newAlertEntry = { message: newAlert.message, date: newAlert.date || new Date().toISOString().split('T')[0], id: Date.now() };
    setAlerts([...alerts, newAlertEntry]);
    onUpdateAlerts([...alerts, newAlertEntry]);
    setNewAlert({ message: '', date: '' });
    setIsModalOpen(false);
  };

  const handleDeleteAlert = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette alerte ?')) {
      const updatedAlerts = alerts.filter((alert) => alert.id !== id);
      setAlerts(updatedAlerts);
      onUpdateAlerts(updatedAlerts);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Gestion des Alertes de Sécurité</h3>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 flex items-center">
          <FiPlus className="mr-1" /> Nouvelle Alerte
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td className="px-4 py-2 whitespace-nowrap">{alert.message}</td>
                <td className="px-4 py-2 whitespace-nowrap">{new Date(alert.date).toLocaleDateString()}</td>
                <td className="px-4 py-2 whitespace-nowrap">
                  <button onClick={() => handleDeleteAlert(alert.id)} className="text-red-600 hover:text-red-900">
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
            <h3 className="text-lg font-medium mb-2">Nouvelle Alerte de Sécurité</h3>
            <form onSubmit={handleAddAlert}>
              <input type="text" value={newAlert.message} onChange={(e) => setNewAlert({ ...newAlert, message: e.target.value })} placeholder="Message" className="w-full p-2 border border-gray-300 rounded mb-2" required />
              <input type="date" value={newAlert.date} onChange={(e) => setNewAlert({ ...newAlert, date: e.target.value })} className="w-full p-2 border border-gray-300 rounded mb-2" />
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

export default SecuritySection;