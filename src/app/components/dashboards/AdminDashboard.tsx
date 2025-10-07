import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Sidebar from './Sidebar';
import DashboardHeader from './DashboardHeader';
import IndicatorCard from './IndicatorCard';
import ChartSection from './ChartSection';
import AlertsSection from './AlertsSection';
import UserTable from './UserTable';
import EventCalendar from './EventCalendar';
import FinanceSection from './FinanceSection';
import SecuritySection from './SecuritySection';
import SchoolTrackingSection from './SchoolTrackingSection';
import ReportSection from './ReportSection';
import { FiUsers, FiBook, FiDollarSign, FiAlertTriangle, FiSettings, FiCalendar } from 'react-icons/fi';

function DashboardAdmin() {
  const [ongletActif, setOngletActif] = useState('vue-densemble');
  const [menuReduit, setMenuReduit] = useState(false);
  const [indicateurs, setIndicateurs] = useState({
    alertes: 3,
    etudiants: 150,
    enseignants: 20,
    tauxReussite: '86.5%',
    budget: 245600,
    absences: '8.2%',
    moyenneGenerale: 14.9,
    usagePlateforme: { sessions: 3200, actionsCritiques: 150 },
  });
  const [donneesMensuelles] = useState({
    inscriptions: [120, 135, 150, 145, 160, 170, 180, 165, 155, 140, 130, 125],
  });
  const [alertesRecentes, setAlertesRecentes] = useState([
    { message: 'Taux d\'absences élevé', date: '2025-07-19' },
    { message: 'Budget critique atteint', date: '2025-07-18' },
  ]);
  const [events, setEvents] = useState([
    { id: 1, titre: 'Examens finaux', date: '2025-07-25' },
    { id: 2, titre: 'Réunion enseignante', date: '2025-07-22' },
  ]);
  const [users] = useState([
    { id: 1, name: 'Jean Dupont', role: 'Étudiant', status: 'Actif' },
    { id: 2, name: 'Marie Curie', role: 'Enseignant', status: 'Actif' },
    { id: 3, name: 'Pierre Admin', role: 'Administrateur', status: 'Inactif' },
  ]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [finances] = useState([
    { id: 1, type: 'Revenu', amount: 5000, description: 'Inscription étudiants', date: '2025-07-15' },
    { id: 2, type: 'Dépense', amount: 2000, description: 'Matériel scolaire', date: '2025-07-10' },
  ]);
  const [students] = useState([
    { id: 1, name: 'Jean Dupont', status: 'Payé', date: '2025-07-15' },
    { id: 2, name: 'Marie Curie', status: 'Non payé', date: '2025-07-14' },
    { id: 3, name: 'Luc Martin', status: 'Payé', date: '2025-07-16' },
  ]);
  const [teacherData, setTeacherData] = useState([]);

  // Mettre à jour les indicateurs en fonction des données des professeurs
  useEffect(() => {
    if (teacherData.length > 0) {
      const totalGrades = teacherData.reduce((sum, data) => sum + (parseFloat(data.grade) || 0), 0);
      const totalAbsences = teacherData.reduce((sum, data) => sum + (parseInt(data.absences) || 0), 0);
      const avgGrade = totalGrades / teacherData.length || 0;
      const absenceRate = (totalAbsences / (teacherData.length * 10)) * 100 || 0;
      setIndicateurs((prev) => ({
        ...prev,
        moyenneGenerale: avgGrade.toFixed(1),
        absences: `${absenceRate.toFixed(1)}%`,
        tauxReussite: `${((teacherData.filter((data) => parseFloat(data.grade) >= 10).length / teacherData.length) * 100 || 0).toFixed(1)}%`,
      }));
    }
  }, [teacherData]);

  // Mettre à jour le nombre d'alertes dans indicateurs
  useEffect(() => {
    setIndicateurs((prev) => ({ ...prev, alertes: alertesRecentes.length }));
  }, [alertesRecentes]);

  const handleAddEvent = (newEvent) => {
    setEvents([...events, newEvent]);
    setIsModalOpen(false);
  };

  const handleEditEvent = (updatedEvent) => {
    setEvents(events.map((event) => (event.id === updatedEvent.id ? updatedEvent : event)));
    setIsModalOpen(false);
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  const updateAlerts = (updatedAlerts) => {
    setAlertesRecentes(updatedAlerts);
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      <Sidebar ongletActif={ongletActif} setOngletActif={setOngletActif} menuReduit={menuReduit} setMenuReduit={setMenuReduit} />
      <div className="flex-1 overflow-auto">
        <DashboardHeader ongletActif={ongletActif} indicateurs={indicateurs} />
        <main className="p-4">
          <div>
            {ongletActif === 'vue-densemble' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <IndicatorCard titre="Étudiants" valeur={indicateurs.etudiants} evolution="+12%" icone={FiUsers} couleur="blue" />
                  <IndicatorCard titre="Enseignants" valeur={indicateurs.enseignants} evolution="+2" icone={FiUsers} couleur="green" />
                  <IndicatorCard titre="Taux Réussite" valeur={indicateurs.tauxReussite} evolution="+1.2%" icone={FiBook} couleur="purple" />
                  <IndicatorCard titre="Budget" valeur={`${(indicateurs.budget / 1000).toFixed(1)}k €`} evolution="78%" icone={FiDollarSign} couleur="orange" />
                  <IndicatorCard titre="Absences" valeur={indicateurs.absences} evolution="+0.5%" icone={FiAlertTriangle} couleur="red" />
                  <IndicatorCard titre="Moyenne Gén." valeur={indicateurs.moyenneGenerale} evolution="+0.1" icone={FiBook} couleur="purple" />
                  <IndicatorCard titre="Sessions" valeur={indicateurs.usagePlateforme.sessions} evolution="+50" icone={FiSettings} couleur="gray" />
                  <IndicatorCard titre="Actions Critiques" valeur={indicateurs.usagePlateforme.actionsCritiques} evolution="+10" icone={FiAlertTriangle} couleur="red" />
                </div>
                <ChartSection donneesMensuelles={donneesMensuelles} />
                <div id="alerts-section">
                  <AlertsSection alertesRecentes={alertesRecentes} events={events} />
                </div>
              </>
            )}
            {ongletActif === 'utilisateurs' && <UserTable users={users} />}
            {ongletActif === 'scolarite' && <SchoolTrackingSection students={students} />}
            {ongletActif === 'finances' && <FinanceSection finances={finances} />}
            {ongletActif === 'securite' && <SecuritySection alerts={alertesRecentes} onUpdateAlerts={updateAlerts} />}
            {ongletActif === 'agenda' && (
              <EventCalendar
                events={events}
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                selectedItem={selectedItem}
                setSelectedItem={setSelectedItem}
                handleAddEvent={handleAddEvent}
                handleEditEvent={handleEditEvent}
                handleDeleteEvent={handleDeleteEvent}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            )}
            {ongletActif === 'rapports' && <ReportSection data={teacherData} />}
          </div>
        </main>
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
}

export default DashboardAdmin;