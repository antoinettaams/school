import React, { useState } from 'react';
     import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';

     function UserTable({ users: initialUsers }) {
       const [users, setUsers] = useState(initialUsers);
       const [isModalOpen, setIsModalOpen] = useState(false);
       const [selectedUser, setSelectedUser] = useState(null);
       const [filterRole, setFilterRole] = useState('Tous');

       const handleAddUser = (newUser) => {
         setUsers([...users, { ...newUser, id: Date.now(), status: 'Actif' }]);
         setIsModalOpen(false);
       };

       const handleEditUser = (updatedUser) => {
         setUsers(users.map((user) => (user.id === updatedUser.id ? updatedUser : user)));
         setIsModalOpen(false);
       };

       const handleDeleteUser = (id) => {
         if (window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
           setUsers(users.filter((user) => user.id !== id));
         }
       };

       const filteredUsers = filterRole === 'Tous' ? users : users.filter((user) => user.role === filterRole);

       return (
         <div className="bg-white p-4 rounded-lg shadow-md">
           <div className="flex flex-col sm:flex-row justify-between items-center mb-4">
             <h3 className="text-lg font-medium">Gestion des Utilisateurs</h3>
             <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-2 sm:mt-0">
               <button onClick={() => { setSelectedUser(null); setIsModalOpen(true); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
                 <FiPlus className="mr-1" /> Nouvel Utilisateur
               </button>
               <select onChange={(e) => setFilterRole(e.target.value)} className="p-2 border border-gray-300 rounded-lg">
                 <option value="Tous">Tous</option>
                 <option value="Étudiant">Étudiants</option>
                 <option value="Enseignant">Enseignants</option>
                 <option value="Administrateur">Administrateurs</option>
                 <option value="Comptable">Comptables</option>
               </select>
             </div>
           </div>
           <div className="overflow-x-auto">
             <table className="min-w-full divide-y divide-gray-200">
               <thead className="bg-gray-50">
                 <tr>
                   <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                   <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Rôle</th>
                   <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                   <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                 </tr>
               </thead>
               <tbody className="bg-white divide-y divide-gray-200">
                 {filteredUsers.map((user) => (
                   <tr key={user.id}>
                     <td className="px-4 py-2 whitespace-nowrap">{user.name}</td>
                     <td className="px-4 py-2 whitespace-nowrap">{user.role}</td>
                     <td className="px-4 py-2 whitespace-nowrap">{user.status}</td>
                     <td className="px-4 py-2 whitespace-nowrap">
                       <button onClick={() => { setSelectedUser(user); setIsModalOpen(true); }} className="text-indigo-600 hover:text-indigo-900 mr-2">
                         <FiEdit />
                       </button>
                       <button onClick={() => handleDeleteUser(user.id)} className="text-red-600 hover:text-red-900">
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
                 <h3 className="text-lg font-medium mb-2">{selectedUser ? 'Modifier Utilisateur' : 'Ajouter Utilisateur'}</h3>
                 <form
                   onSubmit={(e) => {
                     e.preventDefault();
                     const formData = new FormData(e.target);
                     const userData = {
                       id: selectedUser?.id || Date.now(),
                       name: formData.get('name'),
                       role: formData.get('role'),
                       status: formData.get('status'),
                     };
                     if (selectedUser) handleEditUser(userData);
                     else handleAddUser(userData);
                   }}
                 >
                   <input type="text" name="name" defaultValue={selectedUser?.name || ''} placeholder="Nom" className="w-full p-2 border border-gray-300 rounded mb-2" required />
                   <select name="role" defaultValue={selectedUser?.role || 'Étudiant'} className="w-full p-2 border border-gray-300 rounded mb-2" required>
                     <option value="Étudiant">Étudiant</option>
                     <option value="Enseignant">Enseignant</option>
                     <option value="Administrateur">Administrateur</option>
                     <option value="Comptable">Comptable</option>
                   </select>
                   <select name="status" defaultValue={selectedUser?.status || 'Actif'} className="w-full p-2 border border-gray-300 rounded mb-2" required>
                     <option value="Actif">Actif</option>
                     <option value="Inactif">Inactif</option>
                   </select>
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

     export default UserTable;