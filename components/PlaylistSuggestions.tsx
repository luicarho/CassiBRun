import React, { useState, FormEvent, useEffect } from 'react';
import { Song } from '../types';
import { getMotivationalMessageForSong } from '../services/geminiService';
import { getSongs, suggestSong } from '../services/api';
import { searchTrack, Track } from '../services/musicService';


const PlaylistSuggestions: React.FC = () => {
  const [songTitle, setSongTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [suggestions, setSuggestions] = useState<Song[]>([]);
  
  const [isSearching, setIsSearching] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  
  const [foundTrack, setFoundTrack] = useState<Track | null>(null);
  const [motivationalMessage, setMotivationalMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSongs = async () => {
      setIsFetching(true);
      const songs = await getSongs();
      setSuggestions(songs);
      setIsFetching(false);
    };
    fetchSongs();
  }, []);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!songTitle.trim() || !artist.trim()) {
      setError('Por favor, preencha o nome da música e do artista.');
      return;
    }

    setIsSearching(true);
    setError(null);
    setFoundTrack(null);
    setMotivationalMessage('');

    try {
      const track = await searchTrack(songTitle, artist);
      if (track) {
        setFoundTrack(track);
        const message = await getMotivationalMessageForSong(track.trackName, track.artistName);
        setMotivationalMessage(message);
      } else {
        setError('Não encontramos essa música. Verifique os dados e tente novamente.');
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro desconhecido.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleConfirm = async () => {
    if (!foundTrack) return;

    setIsConfirming(true);
    const newSuggestion = await suggestSong(foundTrack.trackName, foundTrack.artistName);
    setSuggestions(prev => [newSuggestion, ...prev]);
    
    setSongTitle('');
    setArtist('');
    setFoundTrack(null);
    setMotivationalMessage('');
    setIsConfirming(false);
  };

  const handleRetry = () => {
    setFoundTrack(null);
    setError(null);
  };

  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Playlist da Corrida</h2>
        <p className="text-lg text-brand-gray mt-2">Qual música não pode faltar para te dar aquele gás?</p>
        <div className="w-24 h-1 bg-primary-sky mx-auto mt-4 rounded"></div>
      </div>
      
      <div className="max-w-4xl mx-auto bg-brand-surface p-8 rounded-xl shadow-lg border border-white/10">
        {!foundTrack ? (
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">Sugira uma Música</h3>
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="md:col-span-1">
                <label htmlFor="songTitle" className="block text-accent-pink mb-2 text-sm">Música</label>
                <input
                  type="text" id="songTitle" value={songTitle} onChange={(e) => setSongTitle(e.target.value)}
                  className="w-full bg-brand-dark border border-white/20 text-white rounded-lg p-3 focus:ring-2 focus:ring-primary-sky focus:border-primary-sky transition duration-200"
                  placeholder="Ex: Eye of the Tiger"
                />
              </div>
              <div className="md:col-span-1">
                <label htmlFor="artist" className="block text-accent-pink mb-2 text-sm">Artista</label>
                <input
                  type="text" id="artist" value={artist} onChange={(e) => setArtist(e.target.value)}
                  className="w-full bg-brand-dark border border-white/20 text-white rounded-lg p-3 focus:ring-2 focus:ring-primary-sky focus:border-primary-sky transition duration-200"
                  placeholder="Ex: Survivor"
                />
              </div>
              <button
                type="submit" disabled={isSearching}
                className="w-full md:col-span-1 bg-primary-sky text-white font-bold py-3 px-6 rounded-lg hover:bg-accent-pink transition-all duration-300 disabled:bg-brand-gray disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isSearching ? 'Buscando...' : 'Buscar Música'}
              </button>
            </form>
            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
          </div>
        ) : (
          <div className="animate-fade-in text-center">
            <h3 className="text-2xl font-semibold text-white mb-4">Encontramos sua música!</h3>
            {motivationalMessage && (
              <div className="bg-brand-dark border-l-4 border-primary-sky p-4 rounded-r-lg mb-6">
                <p className="text-brand-light italic">"{motivationalMessage}"</p>
              </div>
            )}
             <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-6">
                <img src={foundTrack.artworkUrl100} alt={`Capa do álbum de ${foundTrack.trackName}`} className="w-28 h-28 rounded-lg shadow-lg" />
                <div className="text-left">
                    <p className="text-xl font-bold text-white">{foundTrack.trackName}</p>
                    <p className="text-md text-accent-pink mb-2">{foundTrack.artistName}</p>
                    <audio src={foundTrack.previewUrl} controls className="w-full max-w-xs h-10"></audio>
                </div>
            </div>
            <p className="text-brand-gray mb-6">É essa a música que você quer adicionar?</p>
            <div className="flex justify-center gap-4">
              <button onClick={handleRetry} className="bg-brand-gray/20 text-white font-bold py-2 px-8 rounded-lg hover:bg-brand-gray/40 transition-colors">
                Não, tentar outra
              </button>
              <button onClick={handleConfirm} disabled={isConfirming} className="bg-green-600 text-white font-bold py-2 px-8 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-500">
                {isConfirming ? 'Adicionando...' : 'Sim, é essa!'}
              </button>
            </div>
          </div>
        )}

        <hr className="my-8 border-white/10"/>

        <div>
          <h3 className="text-2xl font-semibold text-white mb-6">Sugestões Recebidas</h3>
          <div className="max-h-[300px] overflow-y-auto pr-2">
            {isFetching ? (
              <div className="text-center text-brand-gray">Carregando sugestões...</div>
            ) : suggestions.length === 0 ? (
              <div className="bg-brand-dark p-6 rounded-xl text-center text-brand-gray">
                <p>Ainda nenhuma sugestão. Seja o primeiro!</p>
              </div>
            ) : (
              <ul className="space-y-4">
                {suggestions.map((song) => (
                  <li key={song.id} className="bg-brand-dark p-4 rounded-lg flex items-center space-x-4 animate-fade-in-down border border-white/10">
                     <div className="text-primary-sky">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" /></svg>
                     </div>
                    <div>
                      <p className="font-semibold text-white">{song.title}</p>
                      <p className="text-sm text-accent-pink">{song.artist}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistSuggestions;