import React from 'react';
     import { Bar } from 'react-chartjs-2';
     import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

     // Enregistrer les composants nécessaires de Chart.js
     ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

     function ChartSection({ donneesMensuelles }) {
       const data = {
         labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
         datasets: [
           {
             label: 'Inscriptions',
             data: donneesMensuelles.inscriptions,
             backgroundColor: 'rgba(99, 102, 241, 0.7)',
             borderColor: 'rgba(99, 102, 241, 1)',
             borderWidth: 1,
           },
         ],
       };

       const options = {
         responsive: true,
         maintainAspectRatio: false,
         plugins: {
           legend: { position: 'top' },
           title: { display: false },
         },
         scales: {
           y: {
             beginAtZero: true,
           },
         },
       };

       return (
         <div className="bg-white p-4 rounded-lg shadow-md mt-4">
           <h3 className="text-lg font-medium mb-4">Inscriptions Mensuelles</h3>
           <div className="h-64">
             <Bar data={data} options={options} />
           </div>
         </div>
       );
     }

     export default ChartSection;