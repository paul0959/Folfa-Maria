import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageCirclePlus } from 'lucide-react';
import { Review } from '../types';

const defaultReviews: Review[] = [];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(defaultReviews);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ author: '', text: '', rating: 5 });

  useEffect(() => {
    const saved = localStorage.getItem('reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        localStorage.setItem('reviews', JSON.stringify(defaultReviews));
      }
    } else {
      localStorage.setItem('reviews', JSON.stringify(defaultReviews));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review: Review = {
      id: Date.now().toString(),
      author: newReview.author,
      text: newReview.text,
      rating: newReview.rating,
      date: new Date().toLocaleDateString('ro-RO', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    
    const updated = [review, ...reviews];
    setReviews(updated);
    localStorage.setItem('reviews', JSON.stringify(updated));
    setNewReview({ author: '', text: '', rating: 5 });
    setShowForm(false);
  };

  return (
    <section className="py-20 bg-stone-100" id="recenzii">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-stone-200 pb-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-serif text-stone-800 mb-4">Experiențele Clienților</h2>
            <p className="text-stone-600 text-lg">Părerea ta contează. Iată ce spun clienții despre sesiunile de terapie.</p>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="mt-6 md:mt-0 flex items-center gap-2 bg-emerald-100 text-emerald-800 px-5 py-2.5 rounded-full font-medium hover:bg-emerald-200 transition-colors"
          >
            <MessageCirclePlus className="w-5 h-5" />
            Lasă o recenzie
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div 
              initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-stone-200 max-w-3xl mx-auto"
            >
              <h3 className="text-2xl font-serif mb-6 text-stone-800">Adaugă recenzia ta</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Numele tău</label>
                    <input 
                      type="text" 
                      required
                      value={newReview.author}
                      onChange={e => setNewReview({...newReview, author: e.target.value})}
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Nota acordată</label>
                    <select 
                      value={newReview.rating}
                      onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})}
                      className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                    >
                      {[5,4,3,2,1].map(num => (
                        <option key={num} value={num}>{num} Stele</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Experiența ta</label>
                  <textarea 
                    required
                    rows={4}
                    value={newReview.text}
                    onChange={e => setNewReview({...newReview, text: e.target.value})}
                    className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
                    placeholder="Cum te-ai simțit după ședința de masaj?"
                  ></textarea>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="bg-emerald-700 text-white font-medium px-6 py-2.5 rounded-xl hover:bg-emerald-800 transition-colors">
                    Trimite Recenzia
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="bg-stone-200 text-stone-700 font-medium px-6 py-2.5 rounded-xl hover:bg-stone-300 transition-colors">
                    Anulează
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {reviews.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-[2rem] border border-stone-200 shadow-sm">
            <Star className="w-12 h-12 text-stone-300 mx-auto mb-4" />
            <h3 className="text-2xl font-serif text-stone-800 mb-2">Nu există recenzii momentan</h3>
            <p className="text-stone-500">Fii primul care împărtășește experiența de terapie.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="flex text-amber-400 mb-5 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? 'fill-current' : 'text-stone-200'}`} />
                  ))}
                </div>
                <p className="text-stone-600 mb-8 flex-grow leading-relaxed italic text-lg">"{review.text}"</p>
                <div className="flex flex-col border-t border-stone-100 pt-4">
                  <span className="font-semibold text-stone-800">{review.author}</span>
                  <span className="text-stone-400 text-sm mt-1">{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
