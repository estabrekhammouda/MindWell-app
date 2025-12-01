import React, { createContext, useContext, useState } from 'react';
import { Gender } from '@/types/survey';

interface User {
  id: string;
  email: string;
  name: string;
  type: 'user' | 'therapist';
  surveyAnswers?: Record<number, string>;
  gender?: Gender;
  dob?: string;
  isSurveyCompleted?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    type: 'user' | 'therapist';
    gender?: Gender;
  }) => Promise<void>;
  completeSurvey: (answers: Record<number, string>, dob: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  logout: () => {},
  register: async () => {},
  completeSurvey: async () => {},
  isLoading: false,
  error: null
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUser({
        id: '1',
        email,
        name: 'Test User',
        type: 'user',
        isSurveyCompleted: true // Assume completed for demo
      });
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    type: 'user' | 'therapist';
    gender?: Gender;
  }) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUser({
        id: '1',
        email: userData.email,
        name: userData.name,
        type: userData.type,
        gender: userData.gender,
        isSurveyCompleted: false // New users need to complete survey
      });
    } catch (err) {
      setError('Registration failed. Please try again.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const completeSurvey = async (answers: Record<number, string>, dob: string) => {
    if (!user) throw new Error('User not authenticated');
    
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUser({
        ...user,
        surveyAnswers: answers,
        dob,
        isSurveyCompleted: true
      });
    } catch (err) {
      setError('Failed to save survey. Please try again.');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      register, 
      completeSurvey,
      isLoading,
      error
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);