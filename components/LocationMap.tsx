import React from 'react';

const LocationMap: React.FC = () => {
  return (
    <>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Ponto de Encontro</h2>
        <p className="text-lg text-brand-gray mt-2">Veja de perto nosso local de concentração e largada!</p>
        <div className="w-24 h-1 bg-primary-sky mx-auto mt-4 rounded"></div>
      </div>
      <div className="aspect-w-16 aspect-h-7 rounded-lg overflow-hidden shadow-2xl border border-white/10">
        <iframe
          src="https://www.google.com/maps/embed?pb=!4v1762444903000!6m8!1m7!1sW9HKP9LNo8PrNmYP73ztEg!2m2!1d-11.94508308523399!2d-38.07607856832025!3f341.91162777007656!4f-11.322049315270604!5f0.7820865974627469"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Street View da Av. Luiz Gonzaga, Entre Rios-BA"
        ></iframe>
      </div>
       <p className="text-center text-brand-gray mt-4 text-sm">
        Local: Av. Luiz Gonzaga, Entre Rios - BA
      </p>
    </>
  );
};

export default LocationMap;