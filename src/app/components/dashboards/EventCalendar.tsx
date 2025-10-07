import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

function EventCalendar({ events: initialEvents, isModalOpen, setIsModalOpen, selectedItem, setSelectedItem, handleAddEvent, handleEditEvent, handleDeleteEvent, selectedDate, setSelectedDate }) {
  const [events, setEvents] = useState(initialEvents);

  const handleDateClick = (date) => {
    setSelectedDate(date);
    const event = events.find((e) => new Date(e.date).toDateString() === date.toDateString());
    if (event) {
      setSelectedItem(event);
      setIsModalOpen(true);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium">Calendrier des Événements</h3>
        <button onClick={() => { setSelectedItem(null); setIsModalOpen(true); }} className="bg-indigo-600 text-white px-3 py-1 rounded-lg hover:bg-indigo-700 flex items-center">
          <FiPlus className="mr-1" /> Nouvel Événement
        </button>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="md:w-2/3">
          <Calendar
            onClickDay={handleDateClick}
            value={selectedDate}
            tileContent={({ date, view }) =>
              view === 'month' && events.some((e) => new Date(e.date).toDateString() === date.toDateString()) && (
                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-1" />
              )
            }
          />
        </div>
        <div className="md:w-1/3">
          <h4 className="text-md font-medium mb-2">Événements</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {events.length > 0 ? (
              events.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <span>{event.titre} - {new Date(event.date).toLocaleDateString()}</span>
                  <button onClick={() => handleDeleteEvent(event.id)} className="text-red-600 hover:text-red-900">
                    <FiTrash2 />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-500">Aucun événement.</p>
            )}
          </div>
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-96">
            <h3 className="text-lg font-medium mb-2">{selectedItem ? 'Modifier Événement' : 'Ajouter Événement'}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const eventData = {
                  id: selectedItem?.id || Date.now(),
                  titre: formData.get('titre'),
                  date: formData.get('date'),
                };
                if (selectedItem) handleEditEvent(eventData);
                else handleAddEvent(eventData);
              }}
            >
              <input type="text" name="titre" defaultValue={selectedItem?.titre || ''} placeholder="Titre" className="w-full p-2 border border-gray-300 rounded mb-2" required />
              <input type="date" name="date" defaultValue={selectedItem?.date || ''} className="w-full p-2 border border-gray-300 rounded mb-2" required />
              <div className="flex justify-end space-x-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">Annuler</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Sauvegarder</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventCalendar;