import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Phone, Navigation, Calendar, CheckCircle, Sparkles, X, ExternalLink } from 'lucide-react';
import { ReservationData } from '../types';
import { WhatsappIcon } from './SocialIcons';

interface LocationAndReservationProps {
  reservationModalOpen: boolean;
  onCloseReservationModal: () => void;
  onOpenReservationModal: () => void;
}

export const LocationAndReservation: React.FC<LocationAndReservationProps> = ({
  reservationModalOpen,
  onCloseReservationModal,
  onOpenReservationModal
}) => {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    date: '2026-08-08',
    time: '20:00',
    guests: 2,
    area: 'deck',
    specialNote: ''
  });

  const [confirmedMessage, setConfirmedMessage] = useState(false);

  const handleSubmitReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    // Create WhatsApp reservation text
    const text = encodeURIComponent(
      `*RESERVA DE MESA - LA DIVINA PIZZA (PENEDO - RJ)*\n\n` +
      `👤 *Nome:* ${formData.name}\n` +
      `📞 *Telefone:* ${formData.phone}\n` +
      `📅 *Data:* ${formData.date}\n` +
      `⏰ *Horário:* ${formData.time}\n` +
      `👥 *Pessoas:* ${formData.guests} convidados\n` +
      `📍 *Área Preferida:* ${formData.area === 'deck' ? 'Deck ao Ar Livre' : formData.area === 'salao' ? 'Salão Climatizado' : 'Camarote VIP'}\n` +
      (formData.specialNote ? `📝 *Observação:* ${formData.specialNote}\n` : '') +
      `\nSolicito a confirmação da minha reserva!`
    );

    window.open(`https://wa.me/5511999999999?text=${text}`, '_blank');
    setConfirmedMessage(true);
  };

  return (
    <section id="localizacao" className="py-24 bg-[#050508] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wider uppercase mb-4">
            <MapPin className="w-3.5 h-3.5" />
            <span>PONTO NOBRE EM PENEDO - RJ</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Nossa Localização em Penedo
          </h2>
          <p className="font-sans-body text-zinc-400 text-base sm:text-lg">
            Venha desfrutar de momentos inesquecíveis no nosso deck ao ar livre ou no salão acolhedor na principal avenida gastronômica de Penedo.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card Left Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-zinc-900/90 border border-zinc-800 shadow-2xl space-y-6 h-full flex flex-col justify-between">
              
              <div className="space-y-6">
                {/* Endereço */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Nosso Endereço</h3>
                    <p className="text-zinc-200 font-semibold text-sm leading-relaxed">
                      Avenida das Mangueiras, s/n
                    </p>
                    <p className="text-zinc-400 text-sm">Penedo - RJ</p>
                    <span className="text-xs text-amber-400 font-semibold mt-1 block">
                      (No coração gastronômico de Penedo • Fácil Acesso)
                    </span>
                  </div>
                </div>

                {/* Horário */}
                <div className="flex items-start gap-4 pt-6 border-t border-zinc-800">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Horário de Funcionamento</h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      Terça a Domingo: 18h00 às 23h45<br />
                      Sexta e Sábado: 18h00 às 00h30<br />
                      <span className="text-zinc-500 text-xs">Segunda-feira: Fechado para manutenção</span>
                    </p>
                  </div>
                </div>

                {/* Contato */}
                <div className="flex items-start gap-4 pt-6 border-t border-zinc-800">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-white mb-1">Contato & Reservas</h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      (24) 99999-9999 / (24) 3333-4444<br />
                      contato@ladivinapizza.com.br
                    </p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-6 flex flex-col gap-3 border-t border-zinc-800">
                <button
                  onClick={onOpenReservationModal}
                  className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95"
                >
                  <WhatsappIcon className="w-5 h-5 text-white" />
                  <span>Reservar Mesa</span>
                </button>

                <a
                  href="https://maps.app.goo.gl/bYCXHYksyE8a921E7"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-300 hover:bg-amber-500 hover:text-black font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          </div>

          {/* Interactive Map Showcase Right Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 shadow-2xl h-[520px] bg-zinc-950 flex flex-col">
              
              {/* Real Embedded Interactive Google Maps Iframe */}
              <iframe
                title="Mapa Interativo La Divina Pizza Penedo"
                src="https://maps.google.com/maps?q=Avenida%20das%20Mangueiras%2C%20Penedo%2C%20Itatiaia%20-%20RJ&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter brightness-[0.9] contrast-[1.1] grayscale-[0.2]"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Interactive Floating Badge Overlay */}
              <div className="p-4 bg-[#0d0d12]/95 border-t border-zinc-800 backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Avenida das Mangueiras, s/n - Penedo RJ</span>
                  </div>
                  <p className="text-zinc-300 text-xs mt-0.5">Utilize o mapa acima para dar zoom, navegar e tracejar rotas.</p>
                </div>

                <a
                  href="https://maps.app.goo.gl/bYCXHYksyE8a921E7"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-amber-500 text-black font-extrabold text-xs uppercase tracking-wider shrink-0 flex items-center gap-1.5 hover:bg-amber-400 transition-colors"
                >
                  <span>Ver Rota Direta</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Table Reservation Modal */}
        <AnimatePresence>
          {reservationModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-[#0e0e14] border border-amber-500/40 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative shadow-2xl"
              >
                <button
                  onClick={onCloseReservationModal}
                  className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="text-center mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto mb-3">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-white">Reserva de Mesa</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Garanta seu lugar na La Divina em Penedo - RJ sem filas.
                  </p>
                </div>

                {!confirmedMessage ? (
                  <form onSubmit={handleSubmitReservation} className="space-y-4 text-xs">
                    <div>
                      <label htmlFor="res-name" className="block text-zinc-300 font-bold uppercase mb-1">Seu Nome Completo</label>
                      <input
                        id="res-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        spellCheck={false}
                        required
                        placeholder="Ex: Dra. Carolina Mendonça"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label htmlFor="res-tel" className="block text-zinc-300 font-bold uppercase mb-1">WhatsApp de Contato</label>
                      <input
                        id="res-tel"
                        type="tel"
                        name="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        spellCheck={false}
                        required
                        placeholder="Ex: (24) 99999-9999"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="res-date" className="block text-zinc-300 font-bold uppercase mb-1">Data</label>
                        <input
                          id="res-date"
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label htmlFor="res-time" className="block text-zinc-300 font-bold uppercase mb-1">Horário</label>
                        <select
                          id="res-time"
                          name="time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 focus:outline-none focus:border-amber-400"
                        >
                          <option value="18:30">18:30</option>
                          <option value="19:00">19:00</option>
                          <option value="19:30">19:30</option>
                          <option value="20:00">20:00</option>
                          <option value="20:30">20:30</option>
                          <option value="21:00">21:00</option>
                          <option value="21:30">21:30</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="res-guests" className="block text-zinc-300 font-bold uppercase mb-1">Número de Pessoas</label>
                        <select
                          id="res-guests"
                          name="guests"
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                          className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 focus:outline-none focus:border-amber-400"
                        >
                          <option value={2}>2 Pessoas (Casal)</option>
                          <option value={4}>4 Pessoas</option>
                          <option value={6}>6 Pessoas</option>
                          <option value={8}>8+ Pessoas (Família/Grupo)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="res-area" className="block text-zinc-300 font-bold uppercase mb-1">Área Preferida</label>
                        <select
                          id="res-area"
                          name="area"
                          value={formData.area}
                          onChange={(e) => setFormData({ ...formData, area: e.target.value as any })}
                          className="w-full px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 focus:outline-none focus:border-amber-400"
                        >
                          <option value="deck">Deck ao Ar Livre</option>
                          <option value="salao">Salão Acolhedor</option>
                          <option value="camarote">Camarote Reservado</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="res-notes" className="block text-zinc-300 font-bold uppercase mb-1">Observações (Aniversário, Varanda…)</label>
                      <input
                        id="res-notes"
                        type="text"
                        name="notes"
                        placeholder="Ex: Aniversário de casamento, preferência na varanda…"
                        value={formData.specialNote}
                        onChange={(e) => setFormData({ ...formData, specialNote: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-emerald-900/40 mt-4 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                    >
                      <WhatsappIcon className="w-4 h-4 text-white" />
                      <span>Enviar Reserva via WhatsApp</span>
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-4">
                    <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto" />
                    <h4 className="font-serif-luxury text-2xl font-bold text-white">Solicitação Enviada!</h4>
                    <p className="text-xs text-zinc-300 max-w-xs mx-auto">
                      Redirecionamos você para o WhatsApp da nossa recepção para confirmar a sua mesa em Penedo!
                    </p>
                    <button
                      onClick={onCloseReservationModal}
                      className="px-6 py-2.5 rounded-full bg-zinc-800 text-zinc-300 font-bold text-xs uppercase"
                    >
                      Fechar Janela
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
