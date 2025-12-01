import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet
} from 'react-native';
import Slider from '@react-native-community/slider';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '@types/navigation';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';

type DailyScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'DailyAssessment'>;

const DailyAssessment = () => {
  const navigation = useNavigation<DailyScreenNavigationProp>();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  const questions = useMemo(() => [
    {
      id: 1,
      text: "How would you rate your overall mood today? 😊",
      min: "Very Low",
      max: "Very High",
      emoji: "🌈"
    },
    {
      id: 2,
      text: "How rested do you feel? 💤",
      min: "Exhausted",
      max: "Well Rested",
      emoji: "🛌"
    },
    {
      id: 3,
      text: "How manageable does your stress feel? 🧘",
      min: "Overwhelming",
      max: "Manageable",
      emoji: "⚖️"
    },
    {
      id: 4,
      text: "How connected do you feel to others? 👥",
      min: "Isolated",
      max: "Connected",
      emoji: "🤝"
    },
    {
      id: 5,
      text: "How would you describe your energy levels? ⚡",
      min: "No Energy",
      max: "Full of Energy",
      emoji: "🔋"
    }
  ], []);

  const [viewMode, setViewMode] = useState<'intro' | 'assessment' | 'results'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>(() => 
    questions.reduce((acc, q) => ({ ...acc, [q.id]: 5 }), {})
  );
  const [currentScore, setCurrentScore] = useState(0);

  const startAssessment = () => {
    setViewMode('assessment');
    setCurrentQuestion(0);
    setAnswers(questions.reduce((acc, q) => ({ ...acc, [q.id]: 5 }), {}));
  };

  const submitAssessment = () => {
    const total = Object.values(answers).reduce((a, b) => a + b, 0);
    const calculatedScore = Math.round((total / (questions.length * 10)) * 100);
    setCurrentScore(calculatedScore);
    setViewMode('results');
  };

  const restartAssessment = () => {
    setViewMode('intro');
    setCurrentScore(0);
  };

  const getFeedback = () => {
    if (currentScore >= 80) return "🌟 You're thriving! Keep up the great work!";
    if (currentScore >= 60) return "🌱 You're growing! Let's nurture this progress!";
    return "🌻 Every step counts. Be gentle with yourself!";
  };

  const getEmojiBasedOnScore = () => {
    if (currentScore >= 80) return "😄";
    if (currentScore >= 60) return "🙂";
    return "🤗";
  };

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const renderContent = () => {
    if (viewMode === 'intro') {
      return (
        <View style={[styles.card, dailyStyles.introContainer]}>
          <Text style={[styles.cardTitle, { marginBottom: 16 }]}>✨ Your Daily Mental Health Check</Text>
          <View style={dailyStyles.introIcons}>
            <Text style={dailyStyles.emoji}>🧠</Text>
            <Text style={dailyStyles.emoji}>💭</Text>
            <Text style={dailyStyles.emoji}>💪</Text>
            <Text style={dailyStyles.emoji}>❤️</Text>
          </View>
          <Text style={{ marginBottom: 16, textAlign: 'center' }}>
            Take 2 minutes to reflect on your well-being. Your responses will help track your mental health journey.
          </Text>
          
          <TouchableOpacity 
            style={[styles.primaryButton, dailyStyles.startButton]}
            onPress={startAssessment}
          >
            <Text style={styles.buttonText}>Start Today's Assessment 🚀</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (viewMode === 'results') {
      return (
        <View style={[styles.card, dailyStyles.resultsCard]}>
          <Text style={[styles.cardTitle, { marginBottom: 16 }]}>Today's Mental Health Summary ✨</Text>
          <View style={dailyStyles.scoreWrapper}>
            <View style={[dailyStyles.scoreCircle, {
              backgroundColor: `conic-gradient(${colors.primary} ${currentScore}%, ${colors.lightGray} 0%)`
            }]}>
              <View style={dailyStyles.scoreInner}>
                <Text style={dailyStyles.scoreText}>{currentScore}%</Text>
                <Text style={dailyStyles.scoreEmoji}>{getEmojiBasedOnScore()}</Text>
              </View>
            </View>
          </View>
          <Text style={dailyStyles.feedbackText}>{getFeedback()}</Text>
          
          <View style={dailyStyles.dailyTips}>
            <Text style={[styles.cardTitle, { fontSize: 18, marginBottom: 8 }]}>🌿 Daily Wellness Tips</Text>
            <View style={dailyStyles.tipsList}>
              <Text style={dailyStyles.tipItem}>💧 Stay hydrated throughout the day</Text>
              <Text style={dailyStyles.tipItem}>🧘‍♀️ Take 5 minutes for mindful breathing</Text>
              <Text style={dailyStyles.tipItem}>🚶‍♂️ Consider a short walk outside today</Text>
            </View>
          </View>
          
          <TouchableOpacity 
            style={[styles.outlineButton, { marginTop: 16 }]}
            onPress={restartAssessment}
          >
            <Text style={[styles.buttonText, { color: colors.primary }]}>Restart Assessment</Text>
          </TouchableOpacity>
        </View>
      );
    }

    const totalQuestions = questions.length;
    const progressPercentage = ((currentQuestion + 1) / totalQuestions) * 100;
    const currentQ = questions[currentQuestion];

    return (
      <View style={[styles.card, dailyStyles.assessmentContainer]}>
        <View style={dailyStyles.progressContainer}>
          <Text style={dailyStyles.progressText}>
            Question {currentQuestion + 1} of {totalQuestions}
          </Text>
          <View style={dailyStyles.progressBar}>
            <View 
              style={[dailyStyles.progressFill, { width: `${progressPercentage}%` }]}
            />
          </View>
        </View>

        <View style={dailyStyles.questionContainer}>
          <Text style={dailyStyles.questionEmoji}>{currentQ.emoji}</Text>
          <Text style={[styles.cardTitle, { marginBottom: 16, textAlign: 'center' }]}>{currentQ.text}</Text>
          <View style={dailyStyles.scaleLabels}>
            <Text>{currentQ.min}</Text>
            <Text>{currentQ.max}</Text>
          </View>
          <Slider
            minimumValue={1}
            maximumValue={10}
            step={1}
            value={answers[currentQ.id]}
            onValueChange={(value) => handleAnswer(currentQ.id, value)}
            minimumTrackTintColor={colors.primary}
            maximumTrackTintColor={colors.lightGray}
            thumbTintColor={colors.primary}
            style={{ width: '100%' }}
          />
          <Text style={dailyStyles.sliderValue}>
            {answers[currentQ.id]}/10
          </Text>
        </View>

        <View style={dailyStyles.navButtons}>
          {currentQuestion > 0 && (
            <TouchableOpacity onPress={prevQuestion} style={[styles.outlineButton, dailyStyles.navButton]}>
              <Text style={[styles.buttonText, { color: colors.primary }]}>◀ Previous</Text>
            </TouchableOpacity>
          )}
          {currentQuestion < totalQuestions - 1 ? (
            <TouchableOpacity onPress={nextQuestion} style={[styles.primaryButton, dailyStyles.navButton]}>
              <Text style={styles.buttonText}>Next ▶</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={submitAssessment} style={[styles.primaryButton, dailyStyles.navButton]}>
              <Text style={styles.buttonText}>Submit ✅</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={[styles.header, dailyStyles.header]}>
        <Text style={dailyStyles.brand}>MindWell</Text>
        
        <View style={styles.row}>
          <TouchableOpacity style={{ marginRight: 20 }}>
            <Image 
              source={require('@assets/images/notification.png')}
              style={{ width: 24, height: 24 }}
            />
          </TouchableOpacity>
          
          <View style={{ position: 'relative' }}>
            <TouchableOpacity onPress={() => setShowProfileMenu(!showProfileMenu)}>
              <Image 
                source={require('@assets/images/profile.png')}
                style={{ width: 40, height: 40, borderRadius: 20 }}
              />
            </TouchableOpacity>
            
            {showProfileMenu && (
              <View style={styles.profileMenu}>
                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => {
                    setShowProfileMenu(false);
                    navigation.navigate('Profile');
                  }}
                  
                >
                  <Text>👤 Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.menuItem, { borderTopWidth: 1, borderTopColor: colors.lightGray }]}
                  onPress={() => {
                    setShowProfileMenu(false);
                    // Handle logout
                  }}
                >
                  <Text>🚪 Logout</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
      
      <View style={dailyStyles.mainContent}>
        {renderContent()}
      </View>
    </ScrollView>
  );
};

const dailyStyles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  brand: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  mainContent: {
    padding: 16,
  },
  introContainer: {
    alignItems: 'center',
    padding: 20,
  },
  introIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 20,
  },
  emoji: {
    fontSize: 24,
  },
  startButton: {
    width: '100%',
    justifyContent: 'center',
  },
  resultsCard: {
    alignItems: 'center',
    padding: 20,
  },
  scoreWrapper: {
    marginBottom: 20,
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoreEmoji: {
    fontSize: 24,
  },
  feedbackText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  dailyTips: {
    width: '100%',
    marginBottom: 20,
  },
  tipsList: {
    marginLeft: 20,
  },
  tipItem: {
    marginBottom: 8,
    fontSize: 14,
  },
  assessmentContainer: {
    padding: 20,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressText: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.lightGray,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  questionContainer: {
    alignItems: 'center',
  },
  questionEmoji: {
    fontSize: 32,
    marginBottom: 16,
  },
  scaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 8,
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  navButton: {
    minWidth: 120,
  },
});

export default DailyAssessment;