import React, { useState, FormEvent } from 'react';

interface LoginProps {
  onSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate an async check
    setTimeout(() => {
      if (password === 'admin123') {
        onSuccess();
      } else {
        setError('Senha incorreta. Tente novamente.');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark p-4">
      <div className="max-w-md w-full bg-brand-surface rounded-2xl shadow-2xl p-8 border border-white/10 animate-fade-in">
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          Painel de Admin
        </h1>
        <p className="text-center text-brand-gray mb-8">CassiBRun 2025</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="password" className="block text-accent-pink mb-2">Senha de Acesso</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-brand-dark border border-white/20 text-white rounded-lg p-3 focus:ring-2 focus:ring-primary-sky focus:border-primary-sky transition duration-200"
              placeholder="********"
            />
          </div>
          
          {error && <p className="text-red-400 text-center mb-4">{error}</p>}
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary-sky text-white font-bold py-3 px-6 rounded-lg hover:bg-accent-pink transition-all duration-300 disabled:bg-brand-gray disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? 'Verificando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;