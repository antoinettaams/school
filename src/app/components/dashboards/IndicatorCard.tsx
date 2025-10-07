import React from 'react';
     import { FiUsers, FiBook, FiDollarSign, FiAlertTriangle, FiSettings } from 'react-icons/fi';

     function IndicatorCard({ titre, valeur, evolution, icone, couleur }) {
       const IconComponent = icone || FiUsers; // Utilise FiUsers par défaut si aucune icône n'est fournie
       const bgColor = {
         blue: 'bg-blue-100 text-blue-600',
         green: 'bg-green-100 text-green-600',
         purple: 'bg-purple-100 text-purple-600',
         orange: 'bg-orange-100 text-orange-600',
         red: 'bg-red-100 text-red-600',
         gray: 'bg-gray-100 text-gray-600',
       }[couleur] || 'bg-gray-100 text-gray-600';

       return (
         <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center justify-between h-32">
           <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center mb-2`}>
             <IconComponent size={20} />
           </div>
           <div className="text-center">
             <h3 className="text-sm font-medium text-gray-600">{titre}</h3>
             <p className="text-2xl font-bold text-gray-900">{valeur}</p>
             <p className="text-xs text-gray-500">{evolution}</p>
           </div>
         </div>
       );
     }

     export default IndicatorCard;