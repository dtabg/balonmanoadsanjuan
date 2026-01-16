import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppData, NewsItem, Team, Match, Document } from '../types';

const INITIAL_DATA: AppData = {
  news: [
    {
      id: '1',
      title: 'Bienvenidos a la Temporada 2024/2025',
      excerpt: 'Presentamos la guía oficial de la sección con toda la información sobre cuotas, horarios y organigrama.',
      content: 'Desde la Sección de Balonmano os queremos dar la bienvenida. Con el fin de informaros sobre esta nueva temporada hemos elaborado una guía completa. Este año contamos con 4 equipos y una estructura organizativa reforzada para seguir creciendo. La temporada supone un punto de inflexión, buscando una imagen de uniformidad y una estructura piramidal desde la base hasta el equipo Senior.',
      date: '2024-09-01',
      image: 'https://picsum.photos/id/1058/800/400',
      category: 'Club'
    },
    {
      id: '2',
      title: 'Nueva Equipación Deportiva',
      excerpt: 'Renovamos nuestra imagen con un pack de ropa obligatorio para todas las categorías (excepto Benjamín).',
      content: 'La temporada 2024/2025 es un punto de inflexión. Hemos previsto un cambio en la equipación para dar uniformidad. El pack consta de 1 camiseta de competición (primera), 1 camiseta de competición (segunda), 1 pantaloneta y 1 sudadera. El coste es de 54€ por jugador.',
      date: '2024-08-20',
      image: 'https://picsum.photos/id/158/800/400',
      category: 'Club'
    },
    {
      id: '3',
      title: 'Éxito en el IV Torneo de Navidad',
      excerpt: 'Gran ambiente en las jornadas celebradas en la Agrupación.',
      content: 'Seguimos fomentando el balonmano con torneos como el de Navidad, el Torneo Nacional de los Corrales y la Fiesta de Balonmano en la Calle. ¡Gracias a todos por participar!',
      date: '2024-01-10',
      image: 'https://picsum.photos/id/1015/800/400',
      category: 'Partido'
    }
  ],
  teams: [
    {
      id: 't1',
      name: 'Juvenil Femenino',
      category: 'Juvenil Femenino',
      image: 'https://picsum.photos/id/1060/800/500',
      coach: 'Álvaro Pascal',
      players: []
    },
    {
      id: 't2',
      name: 'Infantil Femenino',
      category: 'Infantil Femenino',
      image: 'https://picsum.photos/id/1084/800/500',
      coach: 'Iban Carmona',
      players: []
    },
    {
      id: 't3',
      name: 'Alevín Mixto',
      category: 'Alevín Mixto',
      image: 'https://picsum.photos/id/1080/800/500',
      coach: 'Josune Fuente',
      players: []
    },
    {
      id: 't4',
      name: 'Benjamín Mixto',
      category: 'Benjamín Mixto',
      image: 'https://picsum.photos/id/1040/800/500',
      coach: 'Itziar Sádaba',
      players: []
    }
  ],
  matches: [
    {
      id: 'm1',
      homeTeam: 'AD San Juan',
      awayTeam: 'Beti Onak',
      date: '2024-10-05',
      time: '19:00',
      location: 'Polideportivo AD San Juan',
      scoreHome: 24,
      scoreAway: 22,
      competition: 'Juegos Deportivos Navarra'
    },
    {
      id: 'm2',
      homeTeam: 'Lagunak',
      awayTeam: 'AD San Juan',
      date: '2024-10-12',
      time: '11:00',
      location: 'Barañáin',
      scoreHome: 20,
      scoreAway: 20,
      competition: 'Juegos Deportivos Navarra'
    },
    {
      id: 'm3',
      homeTeam: 'AD San Juan',
      awayTeam: 'Malkaitz',
      date: '2024-10-19',
      time: '10:30',
      location: 'Polideportivo AD San Juan',
      competition: 'Juegos Deportivos Navarra'
    },
    {
      id: 'm4',
      homeTeam: 'Uharte',
      awayTeam: 'AD San Juan',
      date: '2024-10-26',
      time: '12:15',
      location: 'Polideportivo Ugarrandia',
      competition: 'Juegos Deportivos Navarra'
    },
    {
      id: 'm5',
      homeTeam: 'AD San Juan',
      awayTeam: 'Loyola',
      date: '2024-11-02',
      time: '11:30',
      location: 'Polideportivo AD San Juan',
      competition: 'Juegos Deportivos Navarra'
    }
  ],
  documents: [
    {
      id: 'd1',
      title: 'Guía Temporada 2024/2025',
      category: 'Normativa',
      url: '#',
      date: '2024-09-01'
    },
    {
      id: 'd2',
      title: 'Calendario Liga Navarra',
      category: 'Calendario',
      url: '#',
      date: '2024-09-05'
    }
  ]
};

interface DataContextType extends AppData {
  addNews: (item: Omit<NewsItem, 'id'>) => void;
  deleteNews: (id: string) => void;
  addTeam: (item: Omit<Team, 'id'>) => void;
  deleteTeam: (id: string) => void;
  addMatch: (item: Omit<Match, 'id'>) => void;
  deleteMatch: (id: string) => void;
  updateMatch: (item: Match) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(INITIAL_DATA);
  const [loaded, setLoaded] = useState(false);

  // Load from local storage with safety check
  useEffect(() => {
    try {
      const stored = localStorage.getItem('sanjuan_handball_data_v2');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed.teams || parsed.teams.length === 0) {
           setData(INITIAL_DATA);
        } else {
           setData(parsed);
        }
      } else {
        setData(INITIAL_DATA);
      }
    } catch (e) {
      console.warn("LocalStorage access denied or parsing error. Using initial data.", e);
      setData(INITIAL_DATA);
    }
    setLoaded(true);
  }, []);

  // Save to local storage with safety check
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem('sanjuan_handball_data_v2', JSON.stringify(data));
      } catch (e) {
        console.warn("LocalStorage save failed (likely private mode or quota exceeded).", e);
      }
    }
  }, [data, loaded]);

  const addNews = (item: Omit<NewsItem, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setData(prev => ({ ...prev, news: [newItem, ...prev.news] }));
  };

  const deleteNews = (id: string) => {
    setData(prev => ({ ...prev, news: prev.news.filter(n => n.id !== id) }));
  };

  const addTeam = (item: Omit<Team, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setData(prev => ({ ...prev, teams: [...prev.teams, newItem] }));
  };

  const deleteTeam = (id: string) => {
    setData(prev => ({ ...prev, teams: prev.teams.filter(t => t.id !== id) }));
  };

  const addMatch = (item: Omit<Match, 'id'>) => {
    const newItem = { ...item, id: Date.now().toString() };
    setData(prev => ({ ...prev, matches: [...prev.matches, newItem] }));
  };

  const deleteMatch = (id: string) => {
    setData(prev => ({ ...prev, matches: prev.matches.filter(m => m.id !== id) }));
  };
  
  const updateMatch = (item: Match) => {
      setData(prev => ({
          ...prev,
          matches: prev.matches.map(m => m.id === item.id ? item : m)
      }))
  }

  const resetData = () => {
    setData(INITIAL_DATA);
  };

  return (
    <DataContext.Provider value={{ ...data, addNews, deleteNews, addTeam, deleteTeam, addMatch, deleteMatch, updateMatch, resetData }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};