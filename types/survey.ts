import { ImageSourcePropType } from 'react-native';

export type Gender = "male" | "female" | null;

export interface QuestionOption {
  label: string;
  image: ImageSourcePropType;
}

export interface SurveyQuestion {
  id: number;
  text: string;
  options: QuestionOption[];
}

export type SurveyAnswers = Record<number, string>;

export interface SurveySubmission {
  answers: SurveyAnswers;
  gender: Gender;
  dob: string;
  completedAt?: string;
}