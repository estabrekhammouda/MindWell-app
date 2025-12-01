import { View, Text, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';
import { questions } from '@/constants/questions';
import Question from '@/components/ui/Question';
import { useAuth } from '@context/AuthContext';
import React, { useState } from 'react';
import ProgressSteps from '@/components/ui/ProgressSteps';

export default function SurveyPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const { user, completeSurvey, isLoading } = useAuth();
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  // Prepare steps for ProgressSteps component
  const steps = questions.map((_, index) => ({
    label: `${index + 1}`,
    completed: index < currentIndex,
    active: index === currentIndex
  }));

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1 && answers[currentQuestion.id]) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      await completeSurvey(answers);
      router.replace('/(tabs)/home');
    } catch (err) {
      console.error('Survey submission failed:', err);
    }
  };

  return (
    <View style={[styles.container, { padding: 20 }]}>
      <ProgressSteps steps={steps} />
      
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Text style={styles.cardTitle}>
          Question {currentIndex + 1} of {questions.length}
        </Text>
        
        <Text style={[styles.label, { fontSize: 24, marginBottom: 8 }]}>
          {currentQuestion.text}
        </Text>
        
        <Question
          question={currentQuestion}
          selectedAnswer={answers[currentQuestion.id]}
          onSelect={(answer) => handleAnswerSelect(currentQuestion.id, answer)}
        />
      </ScrollView>

      <View style={styles.ctaButtons}>
        <Pressable
          style={[styles.outlineButton, { flex: 1 }]}
          onPress={handlePrevious}
          disabled={currentIndex === 0}
        >
          <Text style={styles.outlineButtonText}>Previous</Text>
        </Pressable>
        
        {!isLastQuestion ? (
          <Pressable
            style={[
              styles.primaryButton,
              !answers[currentQuestion.id] && styles.disabledButton,
              { flex: 1 }
            ]}
            onPress={handleNext}
            disabled={!answers[currentQuestion.id]}
          >
            <Text style={styles.buttonText}>Next</Text>
          </Pressable>
        ) : (
          <Pressable
            style={[
              styles.primaryButton,
              !answers[currentQuestion.id] && styles.disabledButton,
              { flex: 1 }
            ]}
            onPress={handleSubmit}
            disabled={!answers[currentQuestion.id] || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.buttonText}>Complete</Text>
            )}
          </Pressable>
        )}
      </View>
    </View>
  );
}