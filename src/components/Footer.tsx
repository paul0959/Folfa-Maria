import { Leaf, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 text-emerald-500 font-serif text-2xl font-semibold mb-6">
              <Leaf className="w-6 h-6" />
              <span>Folfa Maria</span>
            </div>
            <p className="text-stone-400 leading-relaxed mb-6 max-w-sm">
              Tehnician maseur cu experiență din 2018. Oferind servicii de masaj terapeutic, relaxare și tratamente de wellness pentru trup și suflet.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Informații de Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 text-emerald-500">
                  <Phone className="w-5 h-5" />
                </div>
                <a href="tel:0745240799" className="text-stone-400 hover:text-emerald-400 transition-colors">
                  0745240799
                </a>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 text-emerald-500">
                  <Mail className="w-5 h-5" />
                </div>
                <a href="mailto:folfamaria@yahoo.com" className="text-stone-400 hover:text-emerald-400 transition-colors">
                  folfamaria@yahoo.com
                </a>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center shrink-0 text-emerald-500 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Comuna+Șanț,+Strada+Principală,+Nr.+931,+Bistrița-Năsăud" 
                  target="_blank" 
                  rel="noreferrer"
                  className="pt-2 text-stone-400 hover:text-emerald-400 transition-colors leading-relaxed"
                >
                  Comuna Șanț,<br/>Strada Principală, Nr. 931
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Locație Hartă</h4>
            <div className="w-full h-48 rounded-2xl overflow-hidden border border-stone-800">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10892.427339796016!2d24.89311091217627!3d47.44754765668383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473618cc5a5abed3%3A0x6b13e84323c907b2!2s%C8%98an%C8%9B!5e0!3m2!1sro!2sro!4v1700000000000!5m2!1sro!2sro" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Harta Locatiei"
              ></iframe>
            </div>
          </div>
        </div>
        
        <div className="border-t border-stone-800 mt-16 pt-8 text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Folfa Maria - Masaj Terapeutic. Toate drepturile rezervate.</p>
        </div>
      </div>
    </footer>
  );
}
