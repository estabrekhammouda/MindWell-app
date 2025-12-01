import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { QuestionOption, SurveyQuestion } from '@/types/survey';
import { colors } from '@constants/colors';
import { styles as appStyles } from '@constants/styles';

interface QuestionProps {
  question: SurveyQuestion;
  selectedAnswer: string | undefined;
  onSelect: (answer: string) => void;
}

const Question: React.FC<QuestionProps> = ({ question, selectedAnswer, onSelect }) => {
  return (
    <View style={localStyles.container}>
      {question.options.map((option) => (
        <TouchableOpacity
          key={option.label}
          style={[
            localStyles.option,
            selectedAnswer === option.label && localStyles.selectedOption
          ]}
          onPress={() => onSelect(option.label)}
        >
          <Image 
            source={option.image} 
            style={localStyles.optionImage}
            resizeMode="contain"
          />
          <Text style={appStyles.optionText}>{option.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 12,
  },
  option: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  selectedOption: {
    borderColor: colors.primary,
    backgroundColor: '#e6f2ff',
  },
  optionImage: {
    width: 80,
    height: 80,
    marginBottom: 8,
  },
});

export default Question;