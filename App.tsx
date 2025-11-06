import React from 'react';
import Header from './components/Header';
import EventDetails from './components/EventDetails';
import Registration from './components/Registration';
import LocationMap from './components/LocationMap';
import PlaylistSuggestions from './components/PlaylistSuggestions';
import MessageWall from './components/MessageWall';
import Footer from './components/Footer';

const App: React.FC = () => {

  const Section: React.FC<{id: string, children: React.ReactNode, className?: string}> = ({ id, children, className }) => (
    <section id={id} className={`py-16 sm:py-24 ${className}`}>
      <div className="container mx-auto px-6">
        {children}
      </div>
    </section>
  );

  return (
    <div className="bg-brand-dark text-brand-light min-h-screen">
      <Header />
      <main>
        <Section id="details">
          <EventDetails />
        </section>
        
        <Section id="location" className="bg-brand-surface">
          <LocationMap />
        </Section>
        
        <Section id="registration">
          <Registration />
        </section>
        
        <Section id="playlist" className="bg-brand-surface">
          <PlaylistSuggestions />
        </Section>

        <Section id="message-wall">
          <MessageWall />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;