import React, { useState, FormEvent, useEffect } from 'react';
import { Message } from '../types';
import { getMessages, postMessage } from '../services/api';

const MessageWall: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      setIsFetching(true);
      const fetchedMessages = await getMessages();
      setMessages(fetchedMessages);
      setIsFetching(false);
    };
    fetchMessages();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Por favor, preencha seu nome e a mensagem.');
      return;
    }
    setError(null);
    setIsSubmitting(true);

    const newMessage = await postMessage(name, message);
    setMessages(prev => [newMessage, ...prev]);

    setName('');
    setMessage('');
    setConfirmation('Sua mensagem foi postada no mural. Obrigado!');
    setTimeout(() => setConfirmation(null), 3000);
    setIsSubmitting(false);
  };

  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Mural de Recados para Cassi</h2>
        <p className="text-lg text-brand-gray mt-2">Deixe uma mensagem de carinho e incentivo!</p>
        <div className="w-24 h-1 bg-primary-sky mx-auto mt-4 rounded"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="bg-brand-surface p-8 rounded-xl shadow-lg border border-white/10">
          <h3 className="text-2xl font-semibold text-white mb-6">Escreva sua Mensagem</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="msg-name" className="block text-accent-pink mb-2">Seu Nome</label>
              <input
                type="text"
                id="msg-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-brand-dark border border-white/20 text-white rounded-lg p-3 focus:ring-2 focus:ring-primary-sky focus:border-primary-sky transition duration-200"
                placeholder="Como devemos te chamar?"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="msg-text" className="block text-accent-pink mb-2">Mensagem</label>
              <textarea
                id="msg-text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full bg-brand-dark border border-white/20 text-white rounded-lg p-3 focus:ring-2 focus:ring-primary-sky focus:border-primary-sky transition duration-200"
                placeholder="Escreva algo legal..."
              ></textarea>
            </div>
            {error && <p className="text-red-400 mb-4">{error}</p>}
            {confirmation && <p className="text-green-400 mb-4">{confirmation}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary-sky text-white font-bold py-3 px-6 rounded-lg hover:bg-accent-pink transition-all duration-300 disabled:bg-brand-gray disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? 'Enviando...' : 'Publicar Mensagem'}
            </button>
          </form>
        </div>

        <div className="max-h-[500px] overflow-y-auto pr-4">
          <h3 className="text-2xl font-semibold text-white mb-6">Recados Carinhosos</h3>
          {isFetching ? (
            <div className="text-center text-brand-gray">Carregando mensagens...</div>
          ) : messages.length === 0 ? (
            <div className="bg-brand-surface p-6 rounded-xl text-center text-brand-gray border border-white/10">
              <p>Nenhuma mensagem ainda. Deixe a primeira!</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {messages.map((msg) => (
                <li key={msg.id} className="bg-brand-surface p-6 rounded-lg animate-fade-in-down border border-white/10">
                  <p className="text-brand-light mb-3">"{msg.message}"</p>
                  <p className="text-right font-semibold text-accent-pink">- {msg.name}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageWall;