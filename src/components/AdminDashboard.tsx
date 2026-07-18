import React from 'react';
import { Booking } from '../types';
import { X, Search, CheckCircle2, XCircle, Trash2, Calendar, User, FileText, Download, TrendingUp, Inbox } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onUpdateStatus: (id: string, status: 'confirmed' | 'cancelled') => void;
  onDeleteBooking: (id: string) => void;
}

export default function AdminDashboard({
  isOpen,
  onClose,
  bookings,
  onUpdateStatus,
  onDeleteBooking,
}: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  if (!isOpen) return null;

  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.idea.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.style.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || b.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  const exportToJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(bookings, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `cga4art-reservas-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-md" />

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        className="relative w-full max-w-5xl bg-background border border-white/15 shadow-2xl shadow-black/85 z-10 flex flex-col h-[90vh] overflow-hidden rounded-2xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-surface-container">
          <div>
            <h2 className="font-headline text-xl md:text-2xl font-black uppercase tracking-tight text-primary flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-ping" />
              Lista de Turnos del Estudio
            </h2>
            <p className="font-mono text-[10px] md:text-xs text-on-surface-variant uppercase mt-0.5">
              Terminal de Artista & Panel de Consultas
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-white/15 bg-white/5 text-primary hover:bg-white hover:text-black transition-all flex items-center justify-center cursor-pointer rounded-full"
            aria-label="Cerrar dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b-2 border-primary">
          <div className="p-4 md:p-5 border-r border-b lg:border-b-0 border-white/10 flex flex-col justify-between">
            <span className="font-mono text-xs uppercase text-on-surface-variant flex items-center gap-1.5">
              <Inbox className="w-3.5 h-3.5 text-white/50" /> Solicitudes Totales
            </span>
            <span className="font-headline text-3xl md:text-4xl font-extrabold text-primary mt-2">{stats.total}</span>
          </div>
          <div className="p-4 md:p-5 border-r border-b lg:border-b-0 border-white/10 flex flex-col justify-between bg-yellow-500/5">
            <span className="font-mono text-xs uppercase text-yellow-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" /> Pendiente de Revisión
            </span>
            <span className="font-headline text-3xl md:text-4xl font-extrabold text-yellow-500 mt-2">{stats.pending}</span>
          </div>
          <div className="p-4 md:p-5 border-r border-white/10 flex flex-col justify-between bg-emerald-500/5">
            <span className="font-mono text-xs uppercase text-emerald-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> Sesiones Confirmadas
            </span>
            <span className="font-headline text-3xl md:text-4xl font-extrabold text-emerald-400 mt-2">{stats.confirmed}</span>
          </div>
          <div className="p-4 md:p-5 flex flex-col justify-between bg-white/5">
            <span className="font-mono text-xs uppercase text-white/50 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-white/40" /> Tasa de Conversión
            </span>
            <span className="font-headline text-3xl md:text-4xl font-extrabold text-primary mt-2">
              {stats.total > 0 ? Math.round((stats.confirmed / stats.total) * 100) : 0}%
            </span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="p-4 bg-surface-container-low border-b border-white/10 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Buscar por nombre, contacto, estilo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-background border border-white/20 pl-10 pr-4 py-2 font-mono text-xs text-primary focus:outline-none focus:border-primary transition-all rounded-full"
            />
          </div>

          <div className="flex w-full md:w-auto items-center gap-2 self-stretch md:self-auto overflow-x-auto pb-1 md:pb-0">
            <span className="font-mono text-xs uppercase text-white/40 hidden lg:inline mr-2">Filtrar:</span>
            {[
              { id: 'all', label: 'todos' },
              { id: 'pending', label: 'pendientes' },
              { id: 'confirmed', label: 'confirmados' },
              { id: 'cancelled', label: 'cancelados' }
            ].map((status) => (
              <button
                key={status.id}
                onClick={() => setFilterStatus(status.id as any)}
                className={`px-3 py-1.5 border border-white/20 font-mono text-[10px] uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer rounded-full ${
                  filterStatus === status.id ? 'bg-primary text-background font-bold' : 'hover:bg-white/5 text-on-surface'
                }`}
              >
                {status.label}
              </button>
            ))}
            <button
              onClick={exportToJson}
              title="Exportar Reservas a JSON"
              className="ml-auto md:ml-4 px-3.5 py-1.5 border border-white/20 text-primary hover:bg-white hover:text-black transition-all flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold cursor-pointer rounded-full"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
          </div>
        </div>

        {/* Main List Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-surface-container-lowest">
          {filteredBookings.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-12 border border-white/10 border-dashed bg-white/5 rounded-xl">
              <FileText className="w-12 h-12 text-white/25 mb-4" />
              <h3 className="font-mono text-sm font-bold uppercase text-primary">No se encontraron solicitudes</h3>
              <p className="font-sans text-xs text-on-surface-variant max-w-sm mt-1">
                Intentá cambiar los términos de búsqueda o los filtros seleccionados para ampliar la búsqueda.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((b) => (
                <div
                  key={b.id}
                  className={`border p-5 bg-background transition-all flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center rounded-2xl ${
                    b.status === 'confirmed'
                      ? 'border-emerald-500/50 hover:border-emerald-500 shadow-emerald-950/20 shadow-lg'
                      : b.status === 'cancelled'
                      ? 'border-rose-500/20 hover:border-rose-500/40'
                      : 'border-white/10 hover:border-primary/40'
                  }`}
                >
                  <div className="space-y-3 flex-1">
                    {/* Header line */}
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                      <span className="font-headline text-lg font-black text-primary uppercase">{b.name}</span>
                      <span className="font-mono text-[10px] text-white/50 border border-white/20 px-2 py-0.5 bg-white/5 uppercase rounded-full">
                        {b.style}
                      </span>
                      <span className="font-mono text-[10px] text-white/40 border border-white/10 px-2 py-0.5 uppercase rounded-full">
                        {b.size} • {b.placement}
                      </span>
                      <span
                        className={`font-mono text-[9px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          b.status === 'confirmed'
                            ? 'bg-emerald-500 text-black'
                            : b.status === 'cancelled'
                            ? 'bg-rose-500 text-white'
                            : 'bg-yellow-500 text-black animate-pulse'
                        }`}
                      >
                        {b.status === 'confirmed' ? 'confirmado' : b.status === 'cancelled' ? 'cancelado' : 'pendiente'}
                      </span>
                    </div>

                    {/* Details row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-2.5 gap-x-4 text-xs">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <User className="w-3.5 h-3.5 text-white/40" />
                        <span className="font-mono text-[11px] truncate select-all">WhatsApp: {b.contact}</span>
                      </div>
                      {b.instagram && b.instagram !== 'Not specified' && (
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="font-mono text-[11px] text-pink-400">Instagram:</span>
                          <a
                            href={`https://instagram.com/${b.instagram.replace('@', '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[11px] text-primary hover:underline"
                          >
                            {b.instagram}
                          </a>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <Calendar className="w-3.5 h-3.5 text-white/40" />
                        <span className="font-mono text-[11px] truncate">
                          Fecha: {b.preferredDate || 'Flexible'}
                        </span>
                      </div>
                      {b.sessionType && (
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="font-mono text-[11px] text-amber-400 font-bold">Sesión:</span>
                          <span className="font-mono text-[11px] text-white/70 uppercase">
                            {b.sessionType.replace('_', ' ')}
                          </span>
                        </div>
                      )}
                      {b.inkPalette && (
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="font-mono text-[11px] text-emerald-400 font-bold">Tinta:</span>
                          <span className="font-mono text-[11px] text-white/70 uppercase">
                            {b.inkPalette.replace('_', ' & ')}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <span className="font-mono text-[11px] text-white/30">Enviada:</span>
                        <span className="font-mono text-[11px] text-white/50">
                          {new Date(b.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Idea text */}
                    <div className="bg-white/5 p-3 border border-white/10 text-xs text-on-surface-variant font-sans leading-relaxed rounded-xl">
                      <strong className="font-mono text-[10px] text-primary uppercase block mb-1">Concepto e Idea del Tatuaje:</strong>
                      {b.idea}
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className="flex gap-2 w-full lg:w-auto shrink-0 border-t border-white/5 pt-3 lg:border-t-0 lg:pt-0 justify-end">
                    {b.status !== 'confirmed' && (
                      <button
                        onClick={() => onUpdateStatus(b.id, 'confirmed')}
                        className="flex-1 lg:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-mono text-[10px] uppercase font-black transition-colors cursor-pointer rounded-full"
                        title="Confirmar Turno"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmar
                      </button>
                    )}
                    {b.status !== 'cancelled' && (
                      <button
                        onClick={() => onUpdateStatus(b.id, 'cancelled')}
                        className="flex-1 lg:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-rose-500/30 text-rose-400 hover:text-rose-300 font-mono text-[10px] uppercase font-bold transition-colors cursor-pointer rounded-full"
                        title="Cancelar Solicitud"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Cancelar
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (confirm('¿Estás absolutamente seguro de que querés eliminar permanentemente esta solicitud de reserva?')) {
                          onDeleteBooking(b.id);
                        }
                      }}
                      className="p-2 bg-white/5 border border-white/10 text-white/50 hover:text-rose-500 hover:bg-rose-950/20 hover:border-rose-500/30 transition-all flex items-center justify-center cursor-pointer rounded-full"
                      title="Eliminar Solicitud"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-surface-container border-t border-white/10 text-center font-mono text-[10px] text-white/30 uppercase tracking-widest">
          Todos los registros se guardan de forma segura de manera local. Proteja la confidencialidad de los clientes.
        </div>
      </motion.div>
    </div>
  );
}
