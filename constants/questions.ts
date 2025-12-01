import { SurveyQuestion } from '@/types/survey';

export const questions: SurveyQuestion[] = [
  {
    id: 1,
    text: "What best describes you?",
    options: [
      { label: "Student", image: require('@/assets/images/student.png') },
      { label: "Professional", image: require('@/assets/images/prof.png') },
      { label: "Parent", image: require('@/assets/images/parent.png') },
      { label: "Retired", image: require('@/assets/images/retired.png') },
    ],
  },
  {
    id: 2,
    text: "How often have you felt overwhelmed in the past two weeks?",
    options: [
      { label: "Never", image: require('@/assets/images/rainbow.png') },
      { label: "Rarely", image: require('@/assets/images/sun.png') },
      { label: "Sometimes", image: require('@/assets/images/moon.png') },
      { label: "Often", image: require('@/assets/images/storm.png') },
      { label: "Always", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 3,
    text: "How would you describe your overall mood recently?",
    options: [
      { label: "Very positive", image: require('@/assets/images/rainbow.png') },
      { label: "Mostly positive", image: require('@/assets/images/sun.png') },
      { label: "Neutral", image: require('@/assets/images/moon.png') },
      { label: "Mostly negative", image: require('@/assets/images/storm.png') },
      { label: "Very negative", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 4,
    text: "How hard is it for you to relax or unwind?",
    options: [
      { label: "Not at all", image: require('@/assets/images/rainbow.png') },
      { label: "Slightly", image: require('@/assets/images/sun.png') },
      { label: "Moderately", image: require('@/assets/images/moon.png') },
      { label: "Very", image: require('@/assets/images/storm.png') },
      { label: "Extremely", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 5,
    text: "Have you lost interest in activities you once enjoyed?",
    options: [
      { label: "No change", image: require('@/assets/images/rainbow.png') },
      { label: "Slightly less", image: require('@/assets/images/sun.png') },
      { label: "Moderately less", image: require('@/assets/images/moon.png') },
      { label: "Significantly less", image: require('@/assets/images/storm.png') },
      { label: "Completely", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 6,
    text: "How often do you avoid social interactions lately?",
    options: [
      { label: "Never", image: require('@/assets/images/rainbow.png') },
      { label: "Rarely", image: require('@/assets/images/sun.png') },
      { label: "Sometimes", image: require('@/assets/images/moon.png') },
      { label: "Often", image: require('@/assets/images/storm.png') },
      { label: "Always", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 7,
    text: "How often does your mind feel distracted or 'foggy'?",
    options: [
      { label: "Never", image: require('@/assets/images/rainbow.png') },
      { label: "Rarely", image: require('@/assets/images/sun.png') },
      { label: "Sometimes", image: require('@/assets/images/moon.png') },
      { label: "Often", image: require('@/assets/images/storm.png') },
      { label: "Constantly", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 8,
    text: "How restful has your sleep been in the past week?",
    options: [
      { label: "Very restful", image: require('@/assets/images/rainbow.png') },
      { label: "Mostly restful", image: require('@/assets/images/sun.png') },
      { label: "Mixed", image: require('@/assets/images/moon.png') },
      { label: "Mostly restless", image: require('@/assets/images/storm.png') },
      { label: "Extremely poor", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 9,
    text: "How often do you feel exhausted during the day?",
    options: [
      { label: "Never", image: require('@/assets/images/rainbow.png') },
      { label: "1-2 days", image: require('@/assets/images/sun.png') },
      { label: "3-4 days", image: require('@/assets/images/moon.png') },
      { label: "5-6 days", image: require('@/assets/images/storm.png') },
      { label: "Daily", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 10,
    text: "How motivated do you feel to complete daily tasks?",
    options: [
      { label: "Very motivated", image: require('@/assets/images/rainbow.png') },
      { label: "Somewhat", image: require('@/assets/images/sun.png') },
      { label: "Neutral", image: require('@/assets/images/moon.png') },
      { label: "Struggling", image: require('@/assets/images/storm.png') },
      { label: "No motivation", image: require('@/assets/images/rain.png') },
    ],
  },
  {
    id: 11,
    text: "How often do you prioritize self-care (like do exercise, hobbies)?",
    options: [
      { label: "Daily", image: require('@/assets/images/rainbow.png') },
      { label: "3-4x/week", image: require('@/assets/images/sun.png') },
      { label: "1-2x/week", image: require('@/assets/images/moon.png') },
      { label: "Rarely", image: require('@/assets/images/storm.png') },
      { label: "Never", image: require('@/assets/images/rain.png') },
    ],
  }
];