import React, { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { FiPlus, FiCheck, FiX, FiTrash2 } from 'react-icons/fi';

// Enregistrer les composants Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

function SchoolTrackingSection({ initialClasses = [] }) {
  const [classes, setClasses] = useState(initialClasses);
  const [selectedClassId, setSelectedClassId] = useState(initialClasses[0]?.id || null);
  const [newClass, setNewClass] = useState({ name: '' });
  const [newStudent, setNewStudent] = useState({ name: '', status: 'Non payé', date: '' });
  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);

  // Calculer les données globales pour le diagramme
  const allStudents = classes.flatMap((cls) => cls.students || []);
  const paidCount = allStudents.filter((student) => student?.status === 'Payé').length;
  const unpaidCount = allStudents.length - paidCount;

  const data = {
    labels: ['Payé', 'Non payé'],
    datasets: [
      {
        data: [paidCount, unpaidCount],
        backgroundColor: ['#36A2EB', '#FF6384'],
        hoverOffset: 4,
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      tooltip: { callbacks: { label: (context) => `${context.label}: ${context.raw}` } },
    },
    animation: { animateRotate: true, animateScale: true },
  };

  // Ajouter une classe
  const handleAddClass = (e) => {
    e.preventDefault();
    setClasses([...classes, { id: Date.now(), name: newClass.name, students: [] }]);
    setNewClass({ name: '' });
    setIsClassModalOpen(false);
    setSelectedClassId(Date.now()); // Sélectionne la nouvelle classe
  };

  // Supprimer une classe
  const handleDeleteClass = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette classe ?')) {
      setClasses(classes.filter((cls) => cls.id !== id));
      setSelectedClassId(classes[0]?.id || null); // Sélectionne la première classe restante
    }
  };

  // Ajouter un élève dans la classe sélectionnée
  const handleAddStudent = (e) => {
    e.preventDefault();
    setClasses(
      classes.map((cls) =>
        cls.id === selectedClassId ? { ...cls, students: [...(cls.students || []), { ...newStudent, id: Date.now(), date: newStudent.date || new Date().toISOString().split('T')[0] }] } : cls
      )
    );
    setNewStudent({ name: '', status: 'Non payé', date: '' });
    setIsStudentModalOpen(false);
  };

  // Mettre à jour le statut d’un élève
  const handleUpdateStatus = (studentId, newStatus) => {
    setClasses(
      classes.map((cls) =>
        cls.id === selectedClassId
          ? {
              ...cls,
              students: cls.students.map((student) =>
                student.id === studentId ? { ...student, status: newStatus, date: new Date().toISOString().split('T')[0] } : student
              ),
            }
          : cls
      )
    );
  };

  const selectedClass = classes.find((cls) => cls.id === selectedClassId);
  const selectedStudents = selectedClass?.students || [];

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Suivi des Paiements Scolaires</h3>
        <div className="flex items-center space-x-6"> {/* Augmenté à space-x-6 pour plus d'espace */}
          <button onClick={() => setIsClassModalOpen(true)} className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 flex items-center">
            <FiPlus className="mr-1" /> Nouvelle Classe
          </button>
          <button onClick={() => setIsStudentModalOpen(true)} className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 flex items-center" disabled={!selectedClassId}>
            <FiPlus className="mr-1" /> Nouvel Élève
          </button>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="md:w-1/2">
          <h4 className="text-md font-medium mb-2">Statut Global des Paiements</h4>
          <Doughnut data={data} options={options} />
        </div>
        <div className="md:w-1/2">
          <div className="mb-2">
            <select
              value={selectedClassId || ''}
              onChange={(e) => setSelectedClassId(parseInt(e.target.value) || null)}
              className="w-full p-2 border border-gray-300 rounded mb-2"
            >
              <option value="">Sélectionner une classe</option>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name}
                </option>
              ))}
            </select>
            {selectedClassId && (
              <button onClick={() => handleDeleteClass(selectedClassId)} className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 flex items-center">
                <FiTrash2 className="mr-1" /> Supprimer
              </button>
            )}
          </div>
          <h4 className="text-md font-medium mb-2">Liste des Élèves</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {selectedStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="px-4 py-2 whitespace-nowrap">{student.name}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{student.status}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{new Date(student.date).toLocaleDateString()}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      {student.status === 'Non payé' ? (
                        <button onClick={() => handleUpdateStatus(student.id, 'Payé')} className="text-green-600 hover:text-green-900 mr-2">
                          <FiCheck />
                        </button>
                      ) : (
                        <button onClick={() => handleUpdateStatus(student.id, 'Non payé')} className="text-red-600 hover:text-red-900">
                          <FiX />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {isClassModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-medium mb-2">Nouvelle Classe</h3>
            <form onSubmit={handleAddClass}>
              <input
                type="text"
                value={newClass.name}
                onChange={(e) => setNewClass({ name: e.target.value })}
                placeholder="Nom de la classe"
                className="w-full p-2 border border-gray-300 rounded mb-2"
                required
              />
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setIsClassModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
                  Annuler
                </button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                  Ajouter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {isStudentModalOpen && selectedClassId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-medium mb-2">Nouvel Élève</h3>
            <form onSubmit={handleAddStudent}>
              <input
                type="text"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                placeholder="Nom"
                className="w-full p-2 border border-gray-300 rounded mb-2"
                required
              />
              <select
                value={newStudent.status}
                onChange={(e) => setNewStudent({ ...newStudent, status: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded mb-2"
              >
                <option value="Non payé">Non payé</option>
                <option value="Payé">Payé</option>
              </select>
              <input
                type="date"
                value={newStudent.date}
                onChange={(e) => setNewStudent({ ...newStudent, date: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded mb-2"
              />
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setIsStudentModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
                  Annuler
                </button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                  Ajouter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SchoolTrackingSection;