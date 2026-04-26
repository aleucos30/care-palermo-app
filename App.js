import React, { useState, useMemo } from 'react';
import { Search, ShieldCheck, MapPin, Stethoscope, Clock, CheckCircle2, Lock, Phone } from 'lucide-react';

// --- DATABASE MOCK (Infrastruttura Dati Palermo) ---
const PROFESSIONISTI = [
  { id: 1, nome: "Dott.ssa Maria G.", ruolo: "Infermiere", spec: "Wound Care & Geriatria", quartiere: "Libertà", prezzo: 35, bio: "Esperta in gestione piaghe da decubito e assistenza domiciliare." },
  { id: 2, nome: "Giuseppe V.", ruolo: "OSS", spec: "Assistenza Base & Igiene", quartiere: "Politeama", prezzo: 20, bio: "Specializzato in supporto motorio per anziani." },
  { id: 3, nome: "Dott. Francesco L.", ruolo: "Infermiere", spec: "Terapia Iniettiva", quartiere: "Stadio", prezzo: 30, bio: "Disponibile per prelievi e somministrazione farmaci h24." },
  { id: 4, nome: "Elena R.", ruolo: "OSS", spec: "Compagnia & Pasti", quartiere: "Notarbartolo", prezzo: 18, bio: "Assistenza non medica e supporto quotidiano." },
  { id: 5, nome: "Dott. Roberto M.", ruolo: "Infermiere", spec: "Cateterismo & Flebo", quartiere: "Zisa", prezzo: 40, bio: "Esperienza decennale in area critica." },
  { id: 6, nome: "Simona T.", ruolo: "OSS", spec: "Demenza & Alzheimer", quartiere: "Libertà", prezzo: 22, bio: "Formazione specifica per supporto cognitivo." }
];

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProf, setSelectedProf] = useState(null);
  const [isBooked, setIsBooked] = useState(false);

  // --- LOGICA DI MATCHING (Filtro Inteligente) ---
  const filteredProfs = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return PROFESSIONISTI.filter(p => 
      p.nome.toLowerCase().includes(term) ||
      p.ruolo.toLowerCase().includes(term) ||
      p.spec.toLowerCase().includes(term) ||
      p.quartiere.toLowerCase().includes(term)
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* NAVBAR */}
      <nav className="bg-white border-b sticky top-0 z-50 px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-1.5 rounded-lg text-white font-bold text-xl text-center">CP</div>
          <span className="font-bold text-xl tracking-tight text-emerald-900 uppercase">Care Palermo</span>
        </div>
        <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 uppercase">
          <ShieldCheck size={14} /> Cyber-Secure & GDPR Compliant
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="bg-emerald-900 text-white py-12 px-6 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">L'assistenza sanitaria a Palermo, sicura e a casa tua.</h1>
        <p className="text-emerald-100 max-w-2xl mx-auto text-lg mb-8">Trova professionisti verificati nei quartieri Libertà, Politeama, Stadio e oltre.</p>
        
        {/* BARRA DI RICERCA */}
        <div className="max-w-xl mx-auto relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Esempio: Infermiere zona Libertà..." 
            className="w-full pl-12 pr-4 py-4 rounded-xl text-slate-900 shadow-2xl focus:ring-4 focus:ring-emerald-500 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* CYBERSECURITY BANNER */}
      <section className="bg-slate-100 py-4 border-b">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap gap-6 justify-center text-slate-500 text-sm font-medium">
          <span className="flex items-center gap-1.5"><Lock size={14} className="text-emerald-600"/> Crittografia End-to-End</span>
          <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-600"/> Professionisti Certificati</span>
          <span className="flex items-center gap-1.5"><Phone size={14} className="text-emerald-600"/> Supporto Locale Palermo</span>
        </div>
      </section>

      {/* DIRECTORY PROFESSIONISTI */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
          Professionisti Disponibili <span className="text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded text-sm">{filteredProfs.length}</span>
        </h2>

        {filteredProfs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfs.map((prof) => (
              <div key={prof.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-16 h-16 bg-slate-200 rounded-full overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${prof.nome}`} alt="Avatar" />
                  </div>
                  <span className="text-emerald-700 font-bold text-lg">€{prof.prezzo}/h</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800">{prof.nome}</h3>
                <div className="flex items-center gap-1 text-emerald-600 font-semibold mb-2">
                  <Stethoscope size={16} /> {prof.ruolo}
                </div>
                <p className="text-slate-500 text-sm mb-4 leading-relaxed">{prof.bio}</p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 p-2 rounded">
                    <MapPin size={14} /> <strong>Quartiere:</strong> {prof.quartiere}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 p-2 rounded">
                    <Clock size={14} /> <strong>Spec:</strong> {prof.spec}
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProf(prof)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-emerald-200"
                >
                  Prenota Assistenza
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400">Nessun professionista trovato per questa ricerca. Prova con 'OSS' o 'Libertà'.</p>
          </div>
        )}
      </main>

      {/* MODALE DI PRENOTAZIONE */}
      {selectedProf && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            {!isBooked ? (
              <>
                <h2 className="text-2xl font-bold mb-2 uppercase tracking-tight">Conferma Servizio</h2>
                <p className="text-slate-500 mb-6 italic text-sm italic">Stai richiedendo assistenza con {selectedProf.nome}</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">IL TUO NOME (FIGLIO/A)</label>
                    <input type="text" className="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Nome e Cognome" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1">NUMERO DI TELEFONO</label>
                    <input type="tel" className="w-full p-3 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="+39 3XX XXXXXXX" />
                  </div>
                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 flex gap-2">
                    <ShieldCheck className="text-blue-600 shrink-0" size={18} />
                    <p className="text-[10px] text-blue-800">I dati medici inseriti sono protetti da crittografia asimmetrica AES-256 prima della trasmissione.</p>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button onClick={() => setSelectedProf(null)} className="flex-1 py-3 text-slate-400 font-bold hover:bg-slate-100 rounded-xl transition-colors">Annulla</button>
                    <button onClick={() => setIsBooked(true)} className="flex-[2] py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-700 transition-all">Invia Richiesta</button>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-2xl font-bold mb-2 uppercase">Richiesta Inviata!</h2>
                <p className="text-slate-500 mb-8">Un nostro coordinatore ti chiamerà entro 15 minuti per confermare il servizio.</p>
                <button 
                  onClick={() => {setSelectedProf(null); setIsBooked(false);}}
                  className="w-full py-3 bg-slate-800 text-white font-bold rounded-xl"
                >
                  Torna alla ricerca
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER LOCALIZZATO */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-white font-bold text-lg mb-2 uppercase tracking-widest">Care Palermo</div>
            <p className="text-sm">Assistenza Sanitaria Certificata a Domicilio.</p>
            <p className="text-[10px] mt-2 opacity-50">Sede Operativa: Palermo (Quartiere Libertà) - P.IVA in corso</p>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Termini</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Lavora con noi</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;