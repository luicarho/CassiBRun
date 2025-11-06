import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Participant } from '../types';
import { getPendingParticipants, getParticipants, confirmPayment, addConfirmedParticipant } from '../services/api';

const AdminDashboard: React.FC = () => {
  const [pending, setPending] = useState<Participant[]>([]);
  const [confirmed, setConfirmed] = useState<Participant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [salesFilter, setSalesFilter] = useState<'total' | 'month' | 'week'>('total');
  
  const [manualName, setManualName] = useState('');
  const [manualPrice, setManualPrice] = useState('');
  const [isSubmittingManual, setIsSubmittingManual] = useState(false);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [pendingData, confirmedData] = await Promise.all([
        getPendingParticipants(),
        getParticipants(),
      ]);
      setPending(pendingData);
      setConfirmed(confirmedData);
    } catch (e) {
      setError("Falha ao carregar os dados. Tente atualizar a página.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleConfirm = async (id: number) => {
    try {
      await confirmPayment(id);
      await fetchData();
    } catch (e) {
      alert("Não foi possível confirmar o pagamento. Tente novamente.");
    }
  };

  const handleManualAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const price = parseFloat(manualPrice);
    if (!manualName.trim() || isNaN(price) || price <= 0) {
      alert('Por favor, insira um nome válido e um preço numérico positivo.');
      return;
    }
    setIsSubmittingManual(true);
    try {
      await addConfirmedParticipant(manualName, price);
      setManualName('');
      setManualPrice('');
      await fetchData();
    } catch (e) {
      alert('Falha ao adicionar participante. Tente novamente.');
    } finally {
      setIsSubmittingManual(false);
    }
};

  const filteredConfirmed = useMemo(() => {
    return confirmed.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [confirmed, searchTerm]);

  const salesData = useMemo(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const weekSales = confirmed
      .filter(p => p.confirmedAt && new Date(p.confirmedAt) >= startOfWeek)
      .reduce((sum, p) => sum + (p.price || 0), 0);

    const monthSales = confirmed
      .filter(p => p.confirmedAt && new Date(p.confirmedAt) >= startOfMonth)
      .reduce((sum, p) => sum + (p.price || 0), 0);
      
    const totalSales = confirmed.reduce((sum, p) => sum + (p.price || 0), 0);

    return { week: weekSales, month: monthSales, total: totalSales };
  }, [confirmed]);

  const displaySales = salesFilter === 'week' ? salesData.week : salesFilter === 'month' ? salesData.month : salesData.total;

  return (
    <div className="min-h-screen bg-brand-dark text-brand-light p-4 sm:p-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-primary-sky">
            Painel de Controle - CassiBRun 2025
          </h1>
          <p className="text-brand-gray mt-2">Gerencie as inscrições e vendas do evento.</p>
        </header>

        {isLoading && <p className="text-center text-lg">Carregando dados...</p>}
        {error && <p className="text-center text-lg text-red-400">{error}</p>}
        
        {!isLoading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            <div className="space-y-12">
              {/* Pending Registrations */}
              <div className="bg-brand-surface p-6 rounded-2xl border border-yellow-500/30">
                <h2 className="text-2xl font-semibold text-yellow-300 mb-6">Inscrições Pendentes ({pending.length})</h2>
                {pending.length === 0 ? (
                  <p className="text-brand-gray">Nenhuma inscrição aguardando confirmação.</p>
                ) : (
                  <ul className="space-y-4 max-h-[40vh] overflow-y-auto pr-2">
                    {pending.map(p => (
                      <li key={p.id} className="bg-brand-dark p-4 rounded-lg flex justify-between items-center border border-white/10">
                        <div>
                          <p className="font-semibold text-white">{p.name}</p>
                          <p className="text-xs text-brand-gray">ID: {p.id}</p>
                        </div>
                        <button 
                          onClick={() => handleConfirm(p.id)}
                          className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm"
                        >
                          Confirmar Pagamento
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              
              {/* Manual Sale */}
              <div className="bg-brand-surface p-6 rounded-2xl border border-primary-sky/30">
                <h2 className="text-2xl font-semibold text-primary-sky mb-6">Adicionar Venda Manual</h2>
                <form onSubmit={handleManualAdd} className="space-y-4">
                  <div>
                    <label htmlFor="manual-name" className="block text-accent-pink text-sm mb-1">Nome do Participante</label>
                    <input id="manual-name" type="text" value={manualName} onChange={e => setManualName(e.target.value)} className="w-full bg-brand-dark border border-white/20 rounded-md p-2 text-white focus:ring-primary-sky focus:border-primary-sky" placeholder="Nome Completo" />
                  </div>
                  <div>
                    <label htmlFor="manual-price" className="block text-accent-pink text-sm mb-1">Valor (R$)</label>
                    <input id="manual-price" type="number" value={manualPrice} onChange={e => setManualPrice(e.target.value)} className="w-full bg-brand-dark border border-white/20 rounded-md p-2 text-white focus:ring-primary-sky focus:border-primary-sky" placeholder="Ex: 15.00" />
                  </div>
                  <button type="submit" disabled={isSubmittingManual} className="w-full bg-primary-sky text-white font-bold py-2 px-4 rounded-lg hover:bg-accent-pink transition-colors disabled:bg-brand-gray">
                    {isSubmittingManual ? 'Adicionando...' : 'Adicionar'}
                  </button>
                </form>
              </div>

            </div>

            <div className="space-y-12">
              {/* Sales Report */}
              <div className="bg-brand-surface p-6 rounded-2xl border border-accent-pink/30">
                <h2 className="text-2xl font-semibold text-accent-pink mb-6">Relatório de Vendas</h2>
                <div className="flex justify-center space-x-2 mb-6 bg-brand-dark p-1 rounded-lg">
                    {(['total', 'month', 'week'] as const).map(f => (
                        <button key={f} onClick={() => setSalesFilter(f)} className={`w-full py-2 px-4 rounded-md text-sm font-bold transition-colors ${salesFilter === f ? 'bg-accent-pink text-brand-dark' : 'text-brand-gray hover:bg-white/10'}`}>
                            {f === 'total' ? 'Total' : f === 'month' ? 'Este Mês' : 'Esta Semana'}
                        </button>
                    ))}
                </div>
                <div className="text-center">
                    <p className="text-brand-gray text-lg">Total Arrecadado</p>
                    <p className="text-5xl font-bold text-white">{displaySales.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                </div>
              </div>

              {/* Confirmed Registrations */}
              <div className="bg-brand-surface p-6 rounded-2xl border border-green-500/30">
                <h2 className="text-2xl font-semibold text-green-400 mb-6">Inscrições Confirmadas ({confirmed.length})</h2>
                 <div className="mb-4">
                   <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Pesquisar por nome..." className="w-full bg-brand-dark border border-white/20 rounded-md p-2 text-white focus:ring-primary-sky focus:border-primary-sky" />
                 </div>
                 {filteredConfirmed.length === 0 ? (
                  <p className="text-brand-gray text-center py-4">{confirmed.length > 0 ? 'Nenhum resultado encontrado.' : 'Nenhuma inscrição confirmada ainda.'}</p>
                ) : (
                  <ul className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {filteredConfirmed.map(p => (
                      <li key={p.id} className="bg-brand-dark p-4 rounded-lg flex justify-between items-center border border-white/10">
                        <p className="font-semibold text-white">{p.name}</p>
                        <p className="font-bold text-green-400">{p.price?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;