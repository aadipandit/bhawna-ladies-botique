
import React, { useState } from 'react';
import { Settings, Users, Calendar, BarChart, Plus, Check, Trash2, Edit } from 'lucide-react';
import { Appointment } from '../types';

const MOCK_APPOINTMENTS: Appointment[] = [
  { id: '1', name: 'Ritu Gupta', phone: '9876543210', date: '2024-05-20', service: 'Bridal Lehenga', status: 'Pending' },
  { id: '2', name: 'Sonia Verma', phone: '9123456789', date: '2024-05-18', service: 'Blouse Stitching', status: 'Confirmed' },
  { id: '3', name: 'Kajal Kaur', phone: '9988776655', date: '2024-05-15', service: 'Suit Alteration', status: 'Completed' },
];

const AdminDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [view, setView] = useState<'appointments' | 'gallery' | 'settings'>('appointments');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col gap-2">
        <h2 className="text-xl font-bold text-gold mb-8 px-2">Admin Panel</h2>
        <button 
          onClick={() => setView('appointments')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'appointments' ? 'bg-gold text-white' : 'text-gray-600 hover:bg-gray-50'}`}
        >
          <Calendar size={20} /> Appointments
        </button>
        <button 
          onClick={() => setView('gallery')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'gallery' ? 'bg-gold text-white' : 'text-gray-600 hover:bg-gray-50'}`}
        >
          <BarChart size={20} /> Manage Designs
        </button>
        <button 
          onClick={() => setView('settings')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${view === 'settings' ? 'bg-gold text-white' : 'text-gray-600 hover:bg-gray-50'}`}
        >
          <Settings size={20} /> Shop Settings
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl serif font-bold capitalize">{view}</h1>
          {view === 'appointments' && (
            <button className="bg-gold text-white px-6 py-2 rounded-xl font-bold shadow-md flex items-center gap-2">
              <Plus size={20} /> Add New
            </button>
          )}
        </div>

        {view === 'appointments' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Customer</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Service</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Date</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Status</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {appointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-gray-800">{apt.name}</p>
                      <p className="text-xs text-gray-500">{apt.phone}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{apt.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{apt.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        apt.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                        apt.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Check size={18} /></button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === 'gallery' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-12 text-gray-400 hover:border-gold hover:text-gold cursor-pointer transition-all">
              <Plus size={48} className="mb-4" />
              <p className="font-bold">Upload New Design</p>
            </div>
            {/* Mock designs */}
            {[1,2,3].map(i => (
              <div key={i} className="relative group rounded-2xl overflow-hidden bg-gray-200 aspect-square shadow-sm">
                <img src={`https://picsum.photos/400/400?random=${i}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="p-3 bg-white text-gray-900 rounded-full"><Edit size={20}/></button>
                  <button className="p-3 bg-red-600 text-white rounded-full"><Trash2 size={20}/></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'settings' && (
          <div className="max-w-2xl bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6">General Settings</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2">Boutique Name</label>
                <input type="text" defaultValue="Bhawna Boutique" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2">Primary WhatsApp</label>
                <input type="text" defaultValue="9682524865" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-500 mb-2">Price Updates</label>
                <p className="text-xs text-gray-400 mb-4">Prices will reflect across the services page instantly.</p>
                <div className="flex gap-4">
                  <button className="flex-grow bg-gold text-white py-3 rounded-xl font-bold">Save Changes</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
