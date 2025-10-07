'use client';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import AdminDashboard from '../components/dashboards/AdminDashboard';
import StudentDashboard from '../components/dashboards/StudentDashboard';
import ProfessorDashboard from '../components/dashboards/ProfessorDashboard';
import AccountantDashboard from '../components/dashboards/AccountantDashboard';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const role = searchParams.get('role');

  useEffect(() => {
    if (!role) {
      // Redirection vers /login si aucun rôle n'est spécifié
      router.push('/login');
    }
  }, [role, router]);

  const renderDashboard = () => {
    switch (role) {
      case 'admin':
        return <AdminDashboard/>;
      case 'etudiant':
        return <StudentDashboard/>;
      case 'professeur':
        return <ProfessorDashboard />;
      case 'comptable':
        return <AccountantDashboard />;
      default:
        return <div>Rôle non reconnu</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-[#ccd8e7] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <h2 className="text-xl font-semibold">Bienvenue, {role || 'Utilisateur'} !</h2>
        </div>
      </header>
      <main>{renderDashboard()}</main>
    </div>
  );
}
