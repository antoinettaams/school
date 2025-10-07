import React, { useState } from 'react';
import { FiHome } from 'react-icons/fi';

function DashboardTeacher({ onSubmitData }) {
  const [formData, setFormData] = useState({ student: '', subject: '', grade: '', absences: '', date: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitData(formData);
    setFormData({ student: '', subject: '', grade: '', absences: '', date: '' });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-medium mb-4">Tableau de Bord Professeur</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={formData.student}
          onChange={(e) => setFormData({ ...formData, student: e.target.value })}
          placeholder="Nom de l'étudiant"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Matière"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="number"
          min="0"
          max="20"
          value={formData.grade}
          onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
          placeholder="Note (/20)"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="number"
          min="0"
          value={formData.absences}
          onChange={(e) => setFormData({ ...formData, absences: e.target.value })}
          placeholder="Nombre d'absences"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded"
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
          Soumettre
        </button>
      </form>
    </div>
  );
}

export default DashboardTeacher;