export type UserProfile = {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'therapist';
    bio?: string;
    phoneNumber?: string;
    profilePicture?: string;
  };
  
  export type TherapistProfile = UserProfile & {
    licenseNumber: string;
    yearsOfExperience: number;
    specializations: string[];
    verified: boolean;
  };
  
  export type MoodEntry = {
    date: string;
    mood: string;
    intensity: number;
    notes?: string;
  };