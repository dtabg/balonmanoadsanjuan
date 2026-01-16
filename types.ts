export interface NewsItem {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  image: string;
  category: 'Club' | 'Partido' | 'Cantera';
}

export interface Player {
  id: string;
  name: string;
  position: string;
  number: number;
}

export interface Team {
  id: string;
  name: string;
  category: string; // e.g., "Senior Masculino A", "Juvenil Femenino"
  image: string;
  coach: string;
  players: Player[];
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  date: string;
  time: string;
  location: string;
  scoreHome?: number;
  scoreAway?: number;
  competition: string;
}

export interface Document {
  id: string;
  title: string;
  category: 'Normativa' | 'Calendario' | 'Inscripciones';
  url: string; // Simulated URL
  date: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}

export interface AppData {
  news: NewsItem[];
  teams: Team[];
  matches: Match[];
  documents: Document[];
}
