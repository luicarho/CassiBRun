
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-surface text-center py-8 border-t border-white/10">
      <div className="container mx-auto px-6">
        <p className="text-brand-gray">
          &copy; {new Date().getFullYear()} CassiBRun 2025. Todos os direitos reservados.
        </p>
        <p className="text-sm text-brand-gray/70 mt-2">
          Um evento para celebrar a vida, a amizade e a corrida!
        </p>
      </div>
    </footer>
  );
};

export default Footer;