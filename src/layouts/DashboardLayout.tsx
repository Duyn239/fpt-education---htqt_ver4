import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';

export function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[#fafafa] overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-[#f8f9fa]">
        <Outlet />
      </main>
    </div>
  );
}
