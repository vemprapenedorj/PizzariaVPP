import React, { useState } from 'react';
import { ArrowUpRight, Calendar, Clock, MapPin, Navigation, Phone, Users } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_INFO } from '../data/trattoriaData';

export const ReservationSection: React.FC = () => {
  const [guests, setGuests] = useState('2 pessoas');
  const [day, setDay] = useState('Sábado');
  const [time, setTime] = useState('20:00');
  const [area, setArea] = useState('Deck ao ar livre');
  const [occasion, setOccasion] = useState('Jantar casual');
  const [guestName, setGuestName] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Informe seu nome para prepararmos a reserva.');
      return;
    }
    setError('');
    const obsPart = notes.trim() ? ` Observação: ${notes.trim()}.` : '';
    const message = `Olá, La Divina! Gostaria de reservar uma mesa em nome de ${guestName.trim()} para ${guests} (${area}) — ${day} às ${time}. Ocasião: ${occasion}.${obsPart}`;
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="reservas"
      className="border-t border-[#DFD3BE] bg-[#F2E8D5] py-20 sm:py-28 text-[#1F1A17]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna Esquerda: Endereço, Horários e Rota */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="font-poster text-xs uppercase tracking-[0.22em] text-[#C13622]">
                Reserve sua Mesa · Penedo, RJ
              </p>
              <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-normal leading-[1.06]">
                Sua mesa no salão ou no deck espera por você.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5D5248]">
                Preencha os detalhes ao lado para enviar sua reserva direto para o WhatsApp da
                recepção — confirmamos a disponibilidade rapidinho.
              </p>
            </div>

            <div className="space-y-4 rounded-xl border border-[#DFD3BE] bg-[#FBF6EC] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-[#C13622]" />
                <div>
                  <p className="font-semibold text-sm text-[#1F1A17]">Onde estamos</p>
                  <p className="text-sm text-[#5D5248]">{RESTAURANT_INFO.addressFull}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#DFD3BE] pt-4">
                <Clock className="h-5 w-5 shrink-0 mt-0.5 text-[#C13622]" />
                <div className="text-sm text-[#5D5248]">
                  <p className="font-semibold text-[#1F1A17]">Horários do forno a lenha</p>
                  <p className="mt-0.5">{RESTAURANT_INFO.hoursWeek}</p>
                  <p>{RESTAURANT_INFO.hoursWeekend}</p>
                  <p className="mt-1 text-xs text-[#173526] font-medium">
                    Segunda-feira: fechado para preparo das massas de 48h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#DFD3BE] pt-4">
                <Phone className="h-5 w-5 shrink-0 mt-0.5 text-[#C13622]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#1F1A17]">Recepção &amp; WhatsApp</p>
                  <a
                    href={buildWhatsAppUrl('Olá, La Divina! Gostaria de falar com a recepção sobre reservas.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C13622] hover:underline font-medium"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#173526] px-5 py-3 text-xs sm:text-sm font-medium text-[#173526] transition hover:bg-[#173526] hover:text-[#FBF6EC]"
              >
                <Navigation className="h-4 w-4" />
                Abrir rota no Google Maps
              </a>
            </div>
          </div>

          {/* Coluna Direita: Formulário de Reserva via WhatsApp */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl border border-[#DFD3BE] bg-[#FBF6EC] p-6 sm:p-10 shadow-sm space-y-6"
          >
            <div className="border-b border-[#DFD3BE] pb-5">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#1F1A17]">
                Solicitar reserva de mesa
              </h3>
              <p className="mt-1 text-sm text-[#5D5248]">
                Ao clicar em confirmar, abrimos o WhatsApp com sua mensagem pronta para envio.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                  <Users className="h-3.5 w-3.5 text-[#C13622]" /> Número de pessoas
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17]"
                >
                  <option>2 pessoas</option>
                  <option>3 a 4 pessoas</option>
                  <option>5 a 6 pessoas</option>
                  <option>7 a 8 pessoas</option>
                  <option>Grupo (9 a 20 pessoas)</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                  <Calendar className="h-3.5 w-3.5 text-[#C13622]" /> Dia da visita
                </span>
                <select
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17]"
                >
                  <option>Hoje</option>
                  <option>Amanhã</option>
                  <option>Sexta-feira</option>
                  <option>Sábado</option>
                  <option>Domingo</option>
                  <option>Outro dia da semana</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center gap-1.5 font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                  <Clock className="h-3.5 w-3.5 text-[#C13622]" /> Horário preferido
                </span>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17]"
                >
                  <option>18:30</option>
                  <option>19:30</option>
                  <option>20:00</option>
                  <option>20:30</option>
                  <option>21:30</option>
                  <option>22:00</option>
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="block font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                  Ambiente preferido
                </span>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17]"
                >
                  <option>Deck ao ar livre</option>
                  <option>Salão próximo ao forno a lenha</option>
                  <option>Salão climatizado</option>
                  <option>Sem preferência</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="block font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                  Seu nome *
                </span>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Ex.: Mariana Souza"
                  required
                  className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17] placeholder:text-[#5D5248]/65"
                />
                {error && <span className="block text-xs font-medium text-[#C13622]">{error}</span>}
              </label>

              <label className="block space-y-1.5">
                <span className="block font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                  Ocasião
                </span>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17]"
                >
                  <option>Jantar casual</option>
                  <option>Jantar romântico</option>
                  <option>Aniversário / Comemoração</option>
                  <option>Encontro em família</option>
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="block font-poster text-xs uppercase tracking-[0.16em] text-[#5D5248]">
                Alguma observação? (opcional)
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: cadeirinha para criança, mesa mais reservada ou restrição alimentar"
                className="w-full rounded-lg border border-[#DFD3BE] bg-[#F2E8D5]/55 px-4 py-3 text-base sm:text-sm text-[#1F1A17] placeholder:text-[#5D5248]/65"
              />
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C13622] px-6 py-4 text-sm font-semibold text-[#FBF6EC] shadow-md transition duration-200 hover:bg-[#9E2A19] active:scale-[0.99] cursor-pointer"
            >
              Confirmar reserva pelo WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
