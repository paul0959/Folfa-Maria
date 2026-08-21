import { motion } from 'motion/react';
import { Award, Clock, Heart } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-white" id="despre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-serif text-stone-800 mb-6">Despre Folfa Maria</h2>
            <p className="text-stone-600 text-lg mb-6 leading-relaxed">
              Pasionată de anatomie și de starea de bine a omului, profesez ca tehnician maseur din anul 2018. 
              Misiunea mea este să te ajut să scapi de dureri, să te relaxezi și să îți recapeți mobilitatea naturală a corpului.
            </p>
            <p className="text-stone-600 text-lg mb-8 leading-relaxed">
              Fiecare sesiune de masaj este adaptată nevoilor tale specifice, combinând tehnici diverse pentru a obține cele mai bune rezultate terapeutice și de relaxare.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-stone-800">Experiență</h4>
                  <p className="text-sm text-stone-500">Din 2018</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-stone-800">Certificări</h4>
                  <p className="text-sm text-stone-500">Tehnician Maseur Acreditat</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square md:aspect-[4/5] bg-stone-200 rounded-3xl overflow-hidden relative shadow-xl">
              <div className="absolute inset-0 bg-stone-100 flex flex-col items-center justify-center text-stone-400">
                 <Heart className="w-16 h-16 mb-4 opacity-50" />
                 <span className="text-sm font-medium">Spațiu pentru fotografie de profil</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop" 
                alt="Masaj terapeutic" 
                className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
