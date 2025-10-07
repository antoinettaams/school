import React from 'react';
import { FiAlertTriangle, FiCalendar } from 'react-icons/fi';

function AlertsSection({ alertesRecentes, events }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mt-4">
      <h3 className="text-lg font-medium mb-4">Alertes Récentes</h3>
      <div className="space-y-2">
        {alertesRecentes.length > 0 ? (
          alertesRecentes.map((alerte, index) => (
            <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg">
              <FiAlertTriangle className="text-red-500 mr-2" />
              <span>{alerte.message} - {new Date(alerte.date).toLocaleDateString()}</span>
            </div>
          ))
        ) : (
          <p className="text-gray-500">Aucune alerte récente.</p>
        )}
        {events.length > 0 && (
          <div className="mt-4">
            <h4 className="text-md font-medium mb-2">Prochains Événements</h4>
            {events.map((event, index) => (
              <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg mt-1">
                <FiCalendar className="text-indigo-500 mr-2" />
                <span>{event.titre} - {new Date(event.date).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AlertsSection;