import React, { useState, useEffect } from 'react';
import { Appointment } from '../types';
import { Calendar, CheckCircle2, XCircle, Clock } from 'lucide-react';

export default function Admin() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await fetch('/api/appointments');
      const data = await res.json();
      if (data.success) {
        setAppointments(data.data.reverse()); // Cele mai noi primele
      }
    } catch (err) {
      console.error('Failed to fetch appointments', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
    // Poll la fiecare 10 secunde pentru a vedea cereri noi
    const interval = setInterval(fetchAppointments, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleConfirm = async (id: string) => {
    try {
      const res = await fetch(`/api/confirm/${id}`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        if (data.isSimulated) {
          alert('ATENȚIE (Mod Simulare):\n\n' + data.message + '\n\nConfigurați parola în Setări pentru a trimite real.');
        } else {
          alert('Succes! Programarea a fost confirmată și clientul a fost notificat prin Email.');
        }
        fetchAppointments();
      } else {
        alert('Eroare: ' + data.message);
      }
    } catch (err) {
      alert('Eroare la conexiunea cu serverul pentru confirmare.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 border border-stone-200">
        <div className="flex items-center justify-between mb-8 border-b border-stone-100 pb-6">
          <h1 className="text-3xl font-serif text-stone-800">Panou de Administrare</h1>
          <button onClick={() => window.location.hash = ''} className="text-stone-500 hover:text-stone-800 underline">
            Înapoi la Site
          </button>
        </div>

        {loading ? (
          <p className="text-stone-500 text-center py-10">Se încarcă...</p>
        ) : appointments.length === 0 ? (
          <p className="text-stone-500 text-center py-10">Nu există programări momentan.</p>
        ) : (
          <div className="space-y-4">
            {appointments.map((apt) => (
              <div key={apt.id} className="border border-stone-200 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 bg-stone-50/50 hover:bg-stone-50 transition-colors">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-stone-800">{apt.name}</h3>
                    {apt.status === 'confirmed' ? (
                      <span className="flex items-center gap-1 text-xs font-medium bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3" />
                        Confirmat
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs font-medium bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                        <Clock className="w-3 h-3" />
                        În așteptare
                      </span>
                    )}
                  </div>
                  <div className="text-stone-600 text-sm space-y-1">
                    <p><span className="font-medium text-stone-700">Serviciu:</span> {apt.service}</p>
                    <p><span className="font-medium text-stone-700">Data și ora:</span> {apt.date} la {apt.time}</p>
                    <p><span className="font-medium text-stone-700">Contact:</span> {apt.phone} | {apt.email}</p>
                  </div>
                </div>
                
                {apt.status === 'pending' && (
                  <button 
                    onClick={() => handleConfirm(apt.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-medium transition-colors whitespace-nowrap self-start md:self-auto"
                  >
                    Confirmă & Notifică
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
