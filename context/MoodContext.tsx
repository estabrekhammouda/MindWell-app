import React, { createContext, useContext, useState } from 'react';
import { MoodType } from '@constants/moods';

interface MoodEntry {
  id: string;
  mood: MoodType;
  intensity: number;
  notes?: string;
  date: string;
}

interface MoodContextType {
  moods: MoodEntry[];
  addMood: (mood: Omit<MoodEntry, 'id'>) => void;
  getMoodsByDate: (date: Date) => MoodEntry[];
}

const MoodContext = createContext<MoodContextType>({
  moods: [],
  addMood: () => {},
  getMoodsByDate: () => []
});

export const MoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [moods, setMoods] = useState<MoodEntry[]>([]);

  const addMood = (mood: Omit<MoodEntry, 'id'>) => {
    setMoods(prev => [...prev, {
      ...mood,
      id: Date.now().toString()
    }]);
  };

  const getMoodsByDate = (date: Date) => {
    return moods.filter(m => new Date(m.date).toDateString() === date.toDateString());
  };

  return (
    <MoodContext.Provider value={{ moods, addMood, getMoodsByDate }}>
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => useContext(MoodContext);