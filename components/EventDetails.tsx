import React from 'react';

interface DetailCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

const DetailCard: React.FC<DetailCardProps> = ({ icon, title, children }) => (
  <div className="bg-brand-surface rounded-xl p-6 border border-white/10 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="flex items-start gap-4">
      <div className="text-primary-sky mt-1 flex-shrink-0">{icon}</div>
      <div>
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-brand-gray">{children}</p>
      </div>
    </div>
  </div>
);

const EventDetails: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Sobre o Evento</h2>
        <div className="w-24 h-1 bg-primary-sky mx-auto mt-4 rounded"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <DetailCard 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
          title="Localização"
        >
          Av. Luiz Gonzaga, Entre Rios - BA
        </DetailCard>
        <DetailCard
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          title="Horários"
        >
          Concentração: 05:30 <br/>
          Largada: 06:20
        </DetailCard>
        <DetailCard
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
          title="Distância"
        >
          5km de pura energia
        </DetailCard>
         <DetailCard
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
          title="Inscrição"
        >
          R$ 15,00 (Valor da camisa)
        </DetailCard>
      </div>
      <div className="text-center mt-16 text-lg text-brand-light">
        <p>E para recarregar as energias, teremos um delicioso <span className="text-accent-pink font-semibold">café da manhã</span> após a corrida!</p>
      </div>
    </div>
  );
};

export default EventDetails;