import React, { useState, FormEvent, useEffect } from 'react';
import { Participant } from '../types';
import { getParticipants, submitPreRegistration } from '../services/api';

const Registration: React.FC = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAwaitingPayment, setIsAwaitingPayment] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  
  const fetchData = async () => {
    setIsLoading(true);
    const confirmedList = await getParticipants();
    setParticipants(confirmedList);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePreRegistration = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor, digite seu nome completo.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    
    await submitPreRegistration(name);
    
    setSubmittedName(name);
    setIsAwaitingPayment(true);
    setName('');
    setIsSubmitting(false);
  };

  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Inscrição e Pagamento</h2>
        <p className="text-lg text-brand-gray mt-2">Garanta sua vaga e sua camisa para a corrida!</p>
        <div className="w-24 h-1 bg-primary-sky mx-auto mt-4 rounded"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="bg-brand-surface p-8 rounded-xl shadow-lg border border-white/10">
          {!isAwaitingPayment ? (
            <>
              <h3 className="text-2xl font-semibold text-white mb-6">1. Faça sua Pré-Inscrição</h3>
              <form onSubmit={handlePreRegistration}>
                <div className="mb-4">
                  <label htmlFor="name" className="block text-accent-pink mb-2">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-brand-dark border border-white/20 text-white rounded-lg p-3 focus:ring-2 focus:ring-primary-sky focus:border-primary-sky transition duration-200"
                    placeholder="Seu nome aqui"
                  />
                </div>
                {error && <p className="text-red-400 mb-4">{error}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary-sky text-white font-bold py-3 px-6 rounded-lg hover:bg-accent-pink transition-all duration-300 disabled:opacity-50"
                >
                  {isSubmitting ? 'Enviando...' : 'Continuar para Pagamento'}
                </button>
              </form>
            </>
          ) : (
            <div className="animate-fade-in-down text-center">
              <h3 className="text-2xl font-semibold text-white mb-2">Quase lá!</h3>
              <p className="text-brand-light mb-6">
                Sua pré-inscrição para <strong className="text-accent-pink">{submittedName}</strong> foi recebida!
                <br/>
                Clique no botão abaixo para finalizar sua inscrição e combinar o pagamento de R$ 15,00 diretamente pelo WhatsApp.
              </p>
              
              <a
                href={`https://wa.me/5575997029917?text=${encodeURIComponent(`Olá! Gostaria de confirmar minha inscrição para a CassiBRun 2025 em nome de: ${submittedName}. Aguardo as instruções para o pagamento da taxa de R$ 15,00.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-green-500 text-white font-bold py-4 px-8 rounded-lg hover:bg-green-600 transition-all duration-300 shadow-lg transform hover:scale-105"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.687-1.475L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.908 6.166l-1.138 4.167 4.274-1.12z"/></svg>
                Finalizar Inscrição no WhatsApp
              </a>
              <p className="text-xs text-brand-gray mt-4">Você será redirecionado para o WhatsApp para falar com a organização.</p>
            </div>
          )}
        </div>

        <div className="max-h-[500px] overflow-y-auto pr-4">
          <h3 className="text-2xl font-semibold text-white mb-6">Corredores Confirmados</h3>
          {isLoading ? (
             <div className="text-center text-brand-gray">Carregando...</div>
          ) : participants.length === 0 ? (
            <div className="bg-brand-surface p-6 rounded-xl text-center text-brand-gray border border-white/10">
              <p>Nenhuma inscrição confirmada ainda.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {participants.map((p) => (
                <li key={p.id} className="bg-brand-surface p-4 rounded-lg flex items-center space-x-4 animate-fade-in-down border border-white/10">
                   <div className="text-green-400">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   </div>
                  <div>
                    <p className="font-semibold text-white">{p.name}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Registration;