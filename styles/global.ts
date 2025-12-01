import { MoodType } from '@constants/moods';

declare global {
  // Mood entry type
  interface MoodEntry {
    id: string;
    mood: MoodType;
    intensity: number;
    notes?: string;
    date: string;
  }

  // Resource type
  interface Resource {
    id: string;
    title: string;
    description: string;
    type: 'audio' | 'reading' | 'writing' | 'video';
    duration?: string;
  }

  // User type
  interface User {
    id: string;
    name: string;
    email: string;
    type: 'user' | 'therapist';
    gender?: string;
  }
  
}
export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
  }