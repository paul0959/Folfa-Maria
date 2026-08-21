import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2 } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'terapeutic',
    date: '',
    time: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [simulationMessage, setSimulationMessage] = useState('');
  const [bookedSlots, setBookedSlots] = useState<{date: string, time: string}[]>([]);

  const fetchBookedSlots = async () => {
    try {
      const response = await fetch('/api/booked-slots');
      const data = await response.json();
      if (data.success) {
        setBookedSlots(data.data);
      }
    } catch (err) {
      console.error('Eroare la preluarea orelor indisponibile', err);
    }
  };

  useEffect(() => {
    fetchBookedSlots();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.time) {
      setError('Vă rugăm să selectați o oră disponibilă.');
      return;
    }
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.message || 'A apărut o eroare.');
      }
      
      if (data.isSimulated) {
        setSimulationMessage(data.message);
      } else {
        setSimulationMessage('');
      }

      setIsSubmitted(true);
      fetchBookedSlots(); // Reîmprospătare date după rezervare cu succes
      setTimeout(() => {
        setIsSubmitted(false);
        setSimulationMessage('');
        setFormData({ name: '', phone: '', email: '', service: 'terapeutic', date: '', time: '' });
      }, 10000); // 10 secunde ca să aibă timp să citească eroarea de simulare
    } catch (err: any) {
      setError(err.message || 'A apărut o eroare de conexiune.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generateTimeSlots = (dateString: string) => {
    if (!dateString) return [];
    const date = new Date(dateString);
    const day = date.getDay(); // 0 is Sunday, 1 is Monday, etc.
    if (day === 0) return []; // Duminica închis
    
    const slots = [];
    const startHour = day === 6 ? 10 : 9;
    const endHour = day === 6 ? 14 : 19;
    
    for (let i = startHour; i < endHour; i++) {
      slots.push(`${i.toString().padStart(2, '0')}:00`);
    }
    return slots;
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="py-24 bg-stone-900 text-stone-50" id="programari">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">Programează o ședință</h2>
            <p className="text-stone-300 text-lg mb-8 leading-relaxed">
              Fă primul pas către starea ta de bine. Completează formularul alăturat pentru a solicita o programare. Vei primi confirmarea pe email și WhatsApp imediat ce solicitarea este procesată.
            </p>
            <div className="bg-stone-800/50 p-8 rounded-[2rem] border border-stone-700">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-900/50 flex items-center justify-center text-emerald-400 shrink-0">
                  <Calendar className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-xl mb-1">Program de lucru</h4>
                  <p className="text-stone-400">Luni - Vineri: 09:00 - 19:00</p>
                  <p className="text-stone-400">Sâmbătă: 10:00 - 14:00</p>
                  <p className="text-stone-400">Duminică: Închis</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="bg-white text-stone-800 p-8 md:p-10 rounded-[2rem] shadow-2xl"
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center min-h-[500px]">
                <CheckCircle2 className="w-20 h-20 text-emerald-500 mb-6" />
                <h3 className="text-3xl font-serif text-stone-800 mb-4">Solicitare Înregistrată!</h3>
                <p className="text-stone-600 max-w-md text-lg leading-relaxed mb-6">
                  Îți mulțumesc, {formData.name}. Am salvat solicitarea ta. 
                  {simulationMessage ? '' : ' Vei primi un mesaj de confirmare pe email în cel mai scurt timp.'}
                </p>
                {simulationMessage && (
                  <div className="bg-amber-50 text-amber-800 p-4 rounded-xl text-sm max-w-md border border-amber-200">
                    <strong>Notă pentru administrator:</strong><br />
                    {simulationMessage}
                  </div>
                )}
                <div className="mt-8 pt-8 border-t border-stone-100 w-full max-w-md">
                  <p className="text-stone-500 text-sm mb-3">Sau dorești să iei legătura direct?</p>
                  <a href="tel:0745240799" className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-xl border-2 border-emerald-600 text-emerald-700 font-medium hover:bg-emerald-50 transition-colors">
                    Apelează Terapeutul Acum
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">Nume complet</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-5 py-3.5 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-stone-50"
                    placeholder="ex. Ioana Popescu"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">Număr de telefon</label>
                    <input 
                      type="tel" 
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-5 py-3.5 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-stone-50"
                      placeholder="07XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Adresă de email</label>
                    <input 
                      type="email" 
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-5 py-3.5 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-stone-50"
                      placeholder="nume@exemplu.ro"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-stone-700 mb-2">Serviciu dorit</label>
                  <select 
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full px-5 py-3.5 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-stone-50"
                  >
                    <option value="terapeutic">Masaj Terapeutic</option>
                    <option value="relaxare">Masaj de Relaxare</option>
                    <option value="drenaj">Drenaj Limfatic</option>
                    <option value="ventuze">Terapie cu Ventuze</option>
                    <option value="pietre">Terapie cu Pietre Calde</option>
                    <option value="reflexoterapie">Reflexoterapie</option>
                    <option value="anticelulitic">Masaj Anticelulitic</option>
                    <option value="trigger">Terapia Trigger Points</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-stone-700 mb-2">Data dorită</label>
                    <input 
                      type="date" 
                      id="date"
                      required
                      min={today}
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value, time: ''})}
                      className="w-full px-5 py-3.5 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-stone-50"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Ora preferată</label>
                    {!formData.date ? (
                      <div className="text-sm text-stone-500 bg-stone-50 p-4 rounded-xl border border-stone-200">
                        Te rugăm să selectezi o dată mai întâi pentru a vedea orele disponibile.
                      </div>
                    ) : generateTimeSlots(formData.date).length === 0 ? (
                      <div className="text-sm text-red-500 bg-red-50 p-4 rounded-xl border border-red-100">
                        Cabinetul este închis în ziua selectată (Duminică).
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {generateTimeSlots(formData.date).map(time => {
                          const isBooked = bookedSlots.some(s => s.date === formData.date && s.time === time);
                          const isSelected = formData.time === time;
                          return (
                            <button
                              type="button"
                              key={time}
                              disabled={isBooked}
                              onClick={() => setFormData({ ...formData, time })}
                              className={`py-3 rounded-xl text-sm font-medium transition-all border ${
                                isBooked 
                                  ? 'bg-stone-100 text-stone-400 border-stone-100 cursor-not-allowed line-through' 
                                  : isSelected 
                                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                                    : 'bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-50'
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
                
                {error && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-4">
                    {error}
                  </div>
                )}
                <button 
                  type="submit"
                  disabled={isSubmitting || !formData.date || !formData.time}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:bg-emerald-700/50 disabled:cursor-not-allowed text-white font-medium py-4 rounded-xl transition-all mt-8 shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 text-lg"
                >
                  {isSubmitting ? 'Se trimite...' : 'Solicită Programarea'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
