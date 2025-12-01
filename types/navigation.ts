import { RouteProp } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type RootStackParamList = {
  Home: undefined;
  Profile: { userId: string };
  DailyAssessment: undefined;
  Login: undefined;
  SignUp: undefined;
  Tracker: undefined;
  Journal: undefined;
  Explore: undefined;
  ProfessionalOnboarding: undefined;
  Recommendation: undefined;
  SurveyQuestions: undefined;
  Exercices: undefined; // Note: Using "Exercices" to match your file name
};

export type TabParamList = {
  home: undefined;
  explore: undefined;
  tracker: undefined;
  journal: undefined;
  profile: undefined;
  exercices: undefined; // Matching your file name
};

export type ExercicesTabProps = BottomTabScreenProps<TabParamList, 'exercices'>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}