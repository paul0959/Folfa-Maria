import { motion } from 'motion/react';
import { Activity, Wind, Droplets, Circle, Flame, HeartHandshake, Sparkles, Target, Clock, CheckCircle2 } from 'lucide-react';

const services = [
  {
    id: 'terapeutic',
    name: 'Masaj Terapeutic',
    description: 'Ideal pentru tratarea durerilor musculare și articulare, redând mobilitatea și funcționalitatea normală a corpului prin tehnici specifice de manipulare a țesuturilor moi.',
    icon: Activity,
    duration: '50/60 min',
    benefits: ['Reduce durerea și inflamația', 'Tratează contracturile musculare', 'Redă mobilitatea articulară']
  },
  {
    id: 'relaxare',
    name: 'Masaj de Relaxare',
    description: 'O evadare din stresul zilnic, pentru relaxare profundă fizică și mentală. Ajută la detensionarea generală și restabilirea echilibrului interior.',
    icon: Wind,
    duration: '50/60 min',
    benefits: ['Elimină stresul și oboseala', 'Îmbunătățește calitatea somnului', 'Relaxează musculatura tensionată']
  },
  {
    id: 'drenaj',
    name: 'Drenaj Limfatic',
    description: 'Tehnică blândă care stimulează circulația limfei, ajutând la eliminarea toxinelor și a retenției de apă, esențială pentru un sistem imunitar puternic.',
    icon: Droplets,
    duration: '50/60 min',
    benefits: ['Reduce edemele și retenția de apă', 'Detoxifiază organismul', 'Susține sistemul imunitar']
  },
  {
    id: 'ventuze',
    name: 'Terapie cu Ventuze',
    description: 'Terapie tradițională care îmbunătățește fluxul sangvin local, oxigenează țesuturile și ajută la detensionarea rapidă a musculaturii profunde.',
    icon: Circle,
    duration: '30/50 min',
    benefits: ['Stimulează circulația sangvină', 'Eliberează blocajele musculare', 'Accelerează recuperarea']
  },
  {
    id: 'pietre',
    name: 'Terapie cu Pietre Calde',
    description: 'Căldura pietrelor vulcanice relaxează profund mușchii și calmează sistemul nervos, topind tensiunile și inducând o stare de bine absolută.',
    icon: Flame,
    duration: '60 min',
    benefits: ['Relaxează profund sistemul nervos', 'Ameliorează circulația', 'Combate insomnia']
  },
  {
    id: 'reflexoterapie',
    name: 'Reflexoterapie',
    description: 'Stimularea punctelor reflexe din tălpi pentru a debloca și echilibra funcțiile organelor interne, restabilind armonia întregului organism.',
    icon: HeartHandshake,
    duration: '45 min',
    benefits: ['Echilibrează funcțiile organelor', 'Stimulează autovindecarea', 'Induce o stare de relaxare']
  },
  {
    id: 'anticelulitic',
    name: 'Masaj Anticelulitic',
    description: 'Masaj viguros care remodelează țesutul adipos, stimulează microcirculația și îmbunătățește considerabil fermitatea și elasticitatea pielii.',
    icon: Sparkles,
    duration: '50 min',
    benefits: ['Diminuează aspectul de coajă de portocală', 'Redă fermitatea pielii', 'Elimină toxinele localizate']
  },
  {
    id: 'trigger',
    name: 'Terapia Trigger Points',
    description: 'Presiune aplicată specific și controlat pe punctele de tensiune maximă (noduli) pentru a elibera spasmele și a opri durerea iradiată.',
    icon: Target,
    duration: '30/50 min',
    benefits: ['Eliberează spasmele musculare severe', 'Oprește durerile iradiate', 'Îmbunătățește flexibilitatea']
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-stone-50" id="servicii">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-6">Serviciile Oferite</h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            Fiecare terapie este adaptată nevoilor tale, folosind tehnici profesioniste pentru a asigura rezultate optime și o relaxare profundă.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-stone-100 hover:shadow-lg hover:border-emerald-100 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shrink-0">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex items-center gap-2 text-stone-500 bg-stone-50 px-4 py-2 rounded-full text-sm font-medium border border-stone-100">
                    <Clock className="w-4 h-4 text-emerald-600" />
                    {service.duration}
                  </div>
                </div>
                
                <h3 className="text-2xl font-serif text-stone-800 mb-4">{service.name}</h3>
                <p className="text-stone-600 leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-stone-100">
                  <h4 className="text-sm font-semibold text-stone-800 uppercase tracking-wider mb-4">Beneficii principale</h4>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-stone-600 text-sm md:text-base">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-tight">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
