import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-stone-100" id="acasa">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-emerald-900/5 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-stone-50/50 to-stone-100"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-emerald-700 font-semibold tracking-wider uppercase text-sm mb-4 block">
            Tehnician Maseur
          </span>
          <h1 className="text-5xl md:text-6xl font-serif text-stone-800 mb-6 leading-tight">
            Echilibru și relaxare <br className="hidden md:block"/> pentru trup și suflet.
          </h1>
          <p className="text-lg text-stone-600 mb-10 leading-relaxed">
            Descoperă beneficiile terapiei prin masaj alături de Folfa Maria. 
            O abordare personalizată pentru sănătatea și starea ta de bine.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
            <a 
              href="#programari" 
              className="bg-emerald-800 hover:bg-emerald-900 text-white px-10 py-4 rounded-full font-medium tracking-wide transition-all shadow-xl shadow-emerald-900/20 hover:shadow-2xl hover:shadow-emerald-900/30 hover:-translate-y-0.5 inline-flex justify-center items-center"
            >
              Programează-te Acum
            </a>
            <a 
              href="#servicii" 
              className="bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 px-10 py-4 rounded-full font-medium tracking-wide transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 inline-flex justify-center items-center"
            >
              Descoperă Serviciile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
