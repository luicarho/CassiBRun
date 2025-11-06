export interface Song {
  id: number;
  title: string;
  artist: string;
}

export interface Participant {
  id: number;
  name: string;
  // FIX: Corrected typo from 'CONFIRMATION' to 'CONFIRMED' to resolve type mismatches.
  status: 'PENDING' | 'CONFIRMED';
  price?: number;
  confirmedAt?: number;
}

export interface Message {
  id: number;
  name: string;
  message: string;
}