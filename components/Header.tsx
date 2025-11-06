import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const eventUrl = typeof window !== 'undefined' ? window.location.href : 'https://cassi.run';
  const shareText = `Vem celebrar e correr na CassiBRun 2025! 🏃‍♀️🎉 5km em homenagem ao aniversário de Cassiane Barbosa. Inscreva-se e saiba mais!`;
  
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(eventUrl);

  const socialLinks = [
    { 
      name: 'WhatsApp', 
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + eventUrl)}`, 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.687-1.475L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.908 6.166l-1.138 4.167 4.274-1.12z"/></svg>
    },
    { 
      name: 'Facebook', 
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v2.385z"/></svg>
    },
    { 
      name: 'Twitter', 
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`, 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.299 1.62 4.227 3.767 4.671-.65.178-1.338.226-2.043.226-.299 0-.58-.028-.85-.081.619 1.954 2.425 3.256 4.495 3.305-1.798 1.41-4.08 2.15-6.55 2.15-.425 0-.845-.025-1.26-.074 2.298 1.47 5.03 2.33 7.98 2.33 9.48 0 14.7-7.9 14.4-14.8v-.62c1.02-.73 1.9-1.65 2.6-2.7z"/></svg>
    },
  ];

  return (
    <>
      <header className="relative bg-brand-dark text-white text-center py-24 sm:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{backgroundImage: "url('https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2070&auto=format&fit=crop')"}}
        ></div>
        <div className="absolute inset-0 bg-brand-dark/80"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent-pink to-primary-sky">
            CassiBRun 2025
          </h1>
          <p className="mt-4 text-lg md:text-xl text-brand-gray max-w-2xl mx-auto">
            Comemore o aniversário de Cassiane Barbosa correndo 5km de pura energia e diversão!
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-6">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="inline-block bg-primary-sky text-white font-bold py-3 px-8 rounded-full hover:bg-accent-pink transition-all transform hover:scale-105 duration-300 shadow-lg shadow-primary-sky/20"
            >
              Sobre a Aniversariante
            </button>
            <div className="flex items-center gap-3">
              <p className="text-brand-gray text-sm font-semibold">Compartilhe:</p>
              <div className="flex space-x-4">
                {socialLinks.map(link => (
                  <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-accent-pink hover:text-white transition-transform transform hover:scale-125 duration-200" aria-label={`Share on ${link.name}`}>
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </header>
      
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          <div className="fixed inset-0" aria-hidden="true" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="relative bg-brand-surface rounded-2xl shadow-2xl max-w-4xl w-11/12 max-h-[90vh] overflow-y-auto m-4 animate-fade-in-down border border-white/10">
            <div className="p-6 sm:p-8">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-brand-gray hover:text-white transition-colors" aria-label="Fechar modal">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                 <div className="animate-fade-in-right">
                  <img 
                    src="https://i.imgur.com/vUMABld.png" 
                    alt="Cassiane Barbosa" 
                    className="rounded-xl shadow-2xl w-full h-auto object-cover border-2 border-accent-pink/50 transform md:rotate-[-3deg] hover:rotate-0 transition-transform duration-500"
                  />
                </div>
                <div className="text-brand-light text-lg space-y-4 animate-fade-in-left">
                  <h2 id="modal-title" className="text-3xl font-bold text-white mb-4">Sobre a Aniversariante</h2>
                  <p>
                    Esta corrida é mais do que um evento esportivo; é uma celebração da vida de uma pessoa extraordinária: <strong className="text-accent-pink">Cassiane Barbosa</strong>.
                  </p>
                  <p>
                    Conhecida por seu espírito incrivelmente bondoso e uma vontade gigante de crescer, Cassi inspira todos ao seu redor. Sua jornada é marcada pela <strong className="text-primary-sky">superação</strong>, pela dedicação à <strong className="text-primary-sky">caridade</strong> e por um propósito claro de <strong className="text-primary-sky">servir com amor</strong>.
                  </p>
                  <p>
                    A CassiBRun é um reflexo da sua energia contagiante e do seu coração generoso. Vamos correr juntos para homenagear essa força da natureza!
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;