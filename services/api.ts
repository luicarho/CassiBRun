import { Participant, Message, Song } from '../types';

// --- SIMULATED DATABASE ---
const db = {
  participants: [] as Participant[],
  messages: [] as Message[],
  songs: [] as Song[],
};

// --- API SIMULATION ---

// Utility to simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

// --- PARTICIPANTS API ---

export const getParticipants = async (): Promise<Participant[]> => {
  await delay(500);
  return db.participants.filter(p => p.status === 'CONFIRMED').sort((a, b) => (b.confirmedAt || 0) - (a.confirmedAt || 0));
};

export const getPendingParticipants = async (): Promise<Participant[]> => {
  await delay(500);
  return db.participants.filter(p => p.status === 'PENDING').reverse();
};


export const getPendingParticipant = async (): Promise<Participant | null> => {
  // In a real app, you'd get this based on a user's session or a token.
  // Here, we'll just find the first pending participant to simulate.
  await delay(200);
  return db.participants.find(p => p.status === 'PENDING') || null;
};

export const submitPreRegistration = async (name: string): Promise<Participant> => {
  await delay(800);
  // In a real app, you would tie a pending registration to a session or user ID
  // to prevent multiple pending registrations from the same user.
  // For this simulation, we will allow multiple pending names.
  
  const newParticipant: Participant = {
    id: Date.now(),
    name,
    status: 'PENDING',
  };
  db.participants.push(newParticipant);
  return newParticipant;
};

export const confirmPayment = async (id: number): Promise<Participant> => {
  await delay(1000);
  const participant = db.participants.find(p => p.id === id);
  if (participant) {
    participant.status = 'CONFIRMED';
    participant.price = 15.00; // Standard registration price
    participant.confirmedAt = Date.now();
    return participant;
  }
  throw new Error('Participant not found');
};

export const addConfirmedParticipant = async (name: string, price: number): Promise<Participant> => {
  await delay(700);
  const newParticipant: Participant = {
    id: Date.now(),
    name,
    status: 'CONFIRMED',
    price,
    confirmedAt: Date.now(),
  };
  db.participants.push(newParticipant);
  return newParticipant;
};


// --- MESSAGES API ---

export const getMessages = async (): Promise<Message[]> => {
  await delay(600);
  return [...db.messages].reverse();
};

export const postMessage = async (name: string, message: string): Promise<Message> => {
  await delay(700);
  const newMessage: Message = {
    id: Date.now(),
    name,
    message,
  };
  db.messages.push(newMessage);
  return newMessage;
};

// --- SONGS API ---

export const getSongs = async (): Promise<Song[]> => {
  await delay(400);
  return [...db.songs].reverse();
};

export const suggestSong = async (title: string, artist: string): Promise<Song> => {
  await delay(500);
  const newSong: Song = {
    id: Date.now(),
    title,
    artist,
  };
  db.songs.push(newSong);
  return newSong;
};