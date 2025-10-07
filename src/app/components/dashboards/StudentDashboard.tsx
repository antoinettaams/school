'use client';

import { useState } from 'react';
import { ArrowUpIcon, ArrowDownIcon, ExclamationTriangleIcon, EnvelopeIcon, CalendarIcon, AcademicCapIcon, DocumentTextIcon, UserCircleIcon } from '@heroicons/react/24/outline';

type Grade = {
  subject: string;
  grade: number;
  classAverage: number;
  evolution: number;
};

type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  type: 'exam' | 'assignment' | 'event';
};

type Alert = {
  id: string;
  type: 'warning' | 'info' | 'urgent';
  message: string;
  date: string;
};

const StudentDashboard = () => {
  // Données simulées
  const [studentInfo] = useState({
    name: "Jean Dupont",
    program: "Licence Informatique",
    semester: "Semestre 2 - 2023/2024",
    status: "Inscrit",
    progress: 65,
  });

  const [stats] = useState({
    average: 14.5,
    averageChange: 0.5,
    absenteeism: 3,
    nextExam: "Maths - 15/06/2024",
  });

  const [grades] = useState<Grade[]>([
    { subject: "Maths", grade: 16, classAverage: 12.5, evolution: 1.2 },
    { subject: "Physique", grade: 13, classAverage: 11.8, evolution: -0.5 },
    { subject: "Anglais", grade: 15, classAverage: 14.2, evolution: 0 },
    { subject: "Algorithmique", grade: 17, classAverage: 15.1, evolution: 1.8 },
  ]);

  const [calendarEvents] = useState<CalendarEvent[]>([
    { id: '1', title: 'Examen de Maths', date: '2024-06-15', type: 'exam' },
    { id: '2', title: 'Rendu TP Physique', date: '2024-06-18', type: 'assignment' },
    { id: '3', title: 'Réunion orientation', date: '2024-06-20', type: 'event' },
  ]);

  const [alerts] = useState<Alert[]>([
    { id: '1', type: 'urgent', message: 'Convocation : Entretien orientation - 20/06', date: '2024-06-10' },
    { id: '2', type: 'warning', message: 'Rappel : Devoir de physique à rendre demain', date: '2024-06-17' },
    { id: '3', type: 'info', message: 'Nouveau message de Mme Dupont (Maths)', date: '2024-06-11' },
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');

  // Composants internes
  const StatsCard = ({ 
    title, 
    value, 
    change, 
    isProgress = false, 
    warning = false,
    icon 
  }: {
    title: string;
    value: string | number;
    change?: number;
    isProgress?: boolean;
    warning?: boolean;
    icon?: React.ReactNode;
  }) => {
    return (
      <div className={`bg-white rounded-lg shadow p-4 ${warning ? 'border-l-4 border-red-500' : ''}`}>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          {icon}
        </div>
        <div className="mt-2">
          <p className="text-2xl font-semibold">
            {isProgress ? `${value}%` : value}
          </p>
          {change !== undefined && (
            <div className={`inline-flex items-center mt-1 text-sm ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change >= 0 ? (
                <ArrowUpIcon className="h-4 w-4 mr-1" />
              ) : (
                <ArrowDownIcon className="h-4 w-4 mr-1" />
              )}
              {Math.abs(change)}%
            </div>
          )}
          {warning && (
            <div className="inline-flex items-center mt-1 text-sm text-red-600">
              <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
              Attention
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Colonne de gauche */}
      <div className="lg:col-span-2 space-y-6">
        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard 
            title="Moyenne générale" 
            value={stats.average} 
            change={stats.averageChange} 
            icon={<AcademicCapIcon className="h-5 w-5 text-blue-500" />}
          />
          <StatsCard 
            title="Absentéisme" 
            value={stats.absenteeism} 
            warning={stats.absenteeism > 10}
            icon={<ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />}
          />
          <StatsCard 
            title="Progression" 
            value={studentInfo.progress} 
            isProgress 
            icon={<ArrowUpIcon className="h-5 w-5 text-green-500" />}
          />
          <StatsCard 
            title="Prochain examen" 
            value={stats.nextExam} 
            icon={<CalendarIcon className="h-5 w-5 text-purple-500" />}
          />
        </div>

        {/* Notes */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Mes notes</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matière</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Note</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Moyenne classe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Évolution</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {grades.map((grade, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grade.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.grade}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.classAverage}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {grade.evolution > 0 ? (
                        <span className="text-green-600">▲ +{grade.evolution}</span>
                      ) : grade.evolution < 0 ? (
                        <span className="text-red-600">▼ {grade.evolution}</span>
                      ) : (
                        <span className="text-gray-500">→ Stable</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Colonne de droite */}
      <div className="space-y-6">
        {/* Calendrier */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Calendrier</h2>
          <div className="space-y-3">
            {calendarEvents.map(event => (
              <div key={event.id} className="flex items-start">
                <div className={`flex-shrink-0 h-2 w-2 mt-2 rounded-full ${
                  event.type === 'exam' ? 'bg-red-500' : 
                  event.type === 'assignment' ? 'bg-orange-500' : 'bg-blue-500'
                }`}></div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-500">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alertes */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Alertes et messages</h2>
          <div className="space-y-4">
            {alerts.map(alert => (
              <div key={alert.id} className={`border-l-4 ${
                alert.type === 'urgent' ? 'border-red-500 bg-red-50' :
                alert.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
                'border-blue-500 bg-blue-50'
              } p-3`}>
                <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                <p className="text-xs text-gray-500 mt-1">{alert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center space-x-4 mb-6">
        <div className="h-16 w-16 rounded-full bg-gray-200 flex items-center justify-center">
          <UserCircleIcon className="h-12 w-12 text-gray-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold">{studentInfo.name}</h2>
          <p className="text-gray-600">{studentInfo.program}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Informations personnelles</h3>
          <div className="space-y-2">
            <p><span className="text-gray-600">Statut:</span> {studentInfo.status}</p>
            <p><span className="text-gray-600">Semestre:</span> {studentInfo.semester}</p>
            <p><span className="text-gray-600">Email:</span> jean.dupont@univ-example.fr</p>
            <p><span className="text-gray-600">Téléphone:</span> +33 6 12 34 56 78</p>
          </div>
        </div>

        <div>
          <h3 className="font-medium text-gray-900 mb-2">Contacts d'urgence</h3>
          <div className="space-y-2">
            <p><span className="text-gray-600">Parent:</span> Marie Dupont (+33 6 98 76 54 32)</p>
            <p><span className="text-gray-600">Tuteur:</span> Dr. Martin (martin@univ-example.fr)</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-medium text-gray-900 mb-2">Documents</h3>
        <div className="flex space-x-4">
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <DocumentTextIcon className="h-5 w-5 mr-2" />
            Télécharger ma carte scolaire
          </button>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <DocumentTextIcon className="h-5 w-5 mr-2" />
            Télécharger mon relevé de notes
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Tableau de Bord Étudiant</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">{studentInfo.name}</span>
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
              <UserCircleIcon className="h-6 w-6 text-gray-500" />
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'dashboard'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Tableau de bord
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'profile'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Mon profil
            </button>
          </div>
        </div>
      </nav>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'dashboard' ? renderDashboard() : renderProfile()}
      </main>
    </div>
  );
};

export default StudentDashboard;