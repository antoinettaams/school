import React from 'react';
   import { Bar } from 'react-chartjs-2';
   import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
   import html2canvas from 'html2canvas';
   import jsPDF from 'jspdf';

   // Enregistrer les composants Chart.js
   ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

   function ReportSection({ data }: { data: any[] }) {
     // Calculs des taux
     const totalEntries = data.length;
     const successCount = data.filter((entry) => parseFloat(entry.grade) >= 10).length;
     const failureCount = totalEntries - successCount;
     const totalAbsences = data.reduce((sum, entry) => sum + (parseInt(entry.absences) || 0), 0);
     const absenceRate = totalEntries > 0 ? (totalAbsences / totalEntries) * 100 : 0; // Pourcentage moyen d'absences
     const dropoutRate = 10; // Taux d'abandon fictif (à ajuster avec données réelles plus tard)

     const chartData = {
       labels: ['Réussite', 'Échec', 'Absences', 'Abandon'],
       datasets: [
         {
           label: 'Taux (%)',
           data: [
             (successCount / totalEntries) * 100 || 0,
             (failureCount / totalEntries) * 100 || 0,
             absenceRate,
             dropoutRate,
           ],
           backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0'],
           borderWidth: 1,
         },
       ],
     };

     const chartOptions = {
       responsive: true,
       plugins: {
         legend: { position: 'top' },
         title: { display: true, text: 'Statistiques des Performances' },
         tooltip: { callbacks: { label: (context) => `${context.label}: ${context.raw.toFixed(1)}%` } },
       },
       scales: {
         y: { beginAtZero: true, max: 100, title: { display: true, text: 'Pourcentage (%)' } },
       },
     };

     // Fonction de téléchargement du PDF
     const handleDownloadPDF = () => {
       const input = document.getElementById('report-section');
       if (input) {
         html2canvas(input).then((canvas) => {
           const imgData = canvas.toDataURL('image/png');
           const pdf = new jsPDF();
           const imgProps = pdf.getImageProperties(imgData);
           const pdfWidth = pdf.internal.pageSize.getWidth();
           const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
           pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
           pdf.save('rapport_professeurs.pdf');
         });
       }
     };

     return (
       <div className="bg-white p-4 rounded-lg shadow-md" id="report-section">
         <h3 className="text-lg font-medium mb-4">Rapports des Professeurs</h3>
         <div className="mb-6">
           <h4 className="text-md font-medium mb-2">Statistiques Visuelles</h4>
           <Bar data={chartData} options={chartOptions} />
         </div>
         <div className="overflow-x-auto">
           <table className="min-w-full divide-y divide-gray-200">
             <thead className="bg-gray-50">
               <tr>
                 <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Étudiant</th>
                 <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Matière</th>
                 <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Note</th>
                 <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Absences</th>
                 <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
               {data.map((entry) => (
                 <tr key={entry.id || entry.date}>
                   <td className="px-4 py-2 whitespace-nowrap">{entry.student || 'N/A'}</td>
                   <td className="px-4 py-2 whitespace-nowrap">{entry.subject || 'N/A'}</td>
                   <td className="px-4 py-2 whitespace-nowrap">{entry.grade ? `${entry.grade}/20` : 'N/A'}</td>
                   <td className="px-4 py-2 whitespace-nowrap">{entry.absences || '0'}</td>
                   <td className="px-4 py-2 whitespace-nowrap">{entry.date ? new Date(entry.date).toLocaleDateString() : 'N/A'}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
         {data.length === 0 && <p className="text-gray-500 mt-4">Aucun rapport soumis pour l'instant.</p>}
         <button
           onClick={handleDownloadPDF}
           className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
         >
           Télécharger le Rapport (PDF)
         </button>
       </div>
     );
   }

   export default ReportSection;