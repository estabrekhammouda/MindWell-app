import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  Button,
  Animated,
  Dimensions,
  Image
} from 'react-native';
import { Audio } from 'expo-av';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

type Exercise = {
  id: string;
  icon: string;
  title: string;
  desc: string;
};

type TimeLeft = {
  breathing: number;
  stretch: number;
  visualization: number;
  mindfulness: number;
};

type TimerRunning = {
  breathing: boolean;
  stretch: boolean;
  visualization: boolean;
  mindfulness: boolean;
};

const Exercice = () => {
  const [audio, setAudio] = useState<Audio.Sound | null>(null);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const [activeExercise, setActiveExercise] = useState<string | null>(null);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [unlockedWords, setUnlockedWords] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    breathing: 120,
    stretch: 180,
    visualization: 300,
    mindfulness: 300
  });
  const [gratitudeList, setGratitudeList] = useState('');
  const [journalEntry, setJournalEntry] = useState('');
  const [affirmation, setAffirmation] = useState('');
  const [confetti, setConfetti] = useState<any[]>([]);
  const [isTimerRunning, setIsTimerRunning] = useState<TimerRunning>({
    breathing: false,
    stretch: false,
    visualization: false,
    mindfulness: false
  });
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const quoteWords = ["Every", "journey", "begins", "with", "a", "single", "step"];
  const colors = ['#8B9D77', '#D4B483', '#C1666B', '#A5BECC', '#E8C547'];

  const exercises: Exercise[] = [
    { id: 'breathing', icon: '🌬️', title: 'Deep Breathing', desc: '2-minute breathing exercise to calm your mind' },
    { id: 'gratitude', icon: '🙏', title: 'Gratitude List', desc: 'List 3 things you\'re grateful for today' },
    { id: 'stretch', icon: '🧘', title: 'Mindful Stretching', desc: '3-minute gentle stretches to release tension' },
    { id: 'journal', icon: '✍️', title: 'Quick Journal', desc: 'Write a short reflection on your thoughts' },
    { id: 'affirmation', icon: '💪', title: 'Affirmations', desc: 'Positive statements to boost your mood' },
    { id: 'visualization', icon: '🌈', title: 'Visualization', desc: '5-minute guided visualization exercise' },
    { id: 'mindfulness', icon: '🍃', title: 'Mindfulness', desc: '5-minute present moment awareness practice' },
    { id: 'doodle', icon: '🎨', title: 'Doodle Therapy', desc: 'Express your feelings through drawing' }
  ];

  // Initialize audio with proper error handling and permissions
  useEffect(() => {
    let isMounted = true;
    let soundInstance: Audio.Sound | null = null;

    const loadAudio = async () => {
      try {
        // Request audio permissions
        const { status } = await Audio.requestPermissionsAsync();
        if (status !== 'granted') {
          console.warn('Audio permission not granted');
          return;
        }

        // Configure audio mode
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });

        // Load sound with corrected path
        const { sound } = await Audio.Sound.createAsync(
          require('../../assets/sounds/nature.mp3'),
          { shouldPlay: false }
        );

        if (isMounted) {
          soundInstance = sound;
          setAudio(sound);
        }
      } catch (error) {
        console.error('Failed to load audio:', error);
      }
    };

    loadAudio();

    return () => {
      isMounted = false;
      if (soundInstance) {
        soundInstance.unloadAsync().catch(e => console.warn('Unload error:', e));
      }
    };
  }, []);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeExercise && isTimerRunning[activeExercise as keyof TimerRunning]) {
      interval = setInterval(() => {
        setTimeLeft(prev => ({
          ...prev,
          [activeExercise]: Math.max(0, prev[activeExercise as keyof TimeLeft] - 1)
        }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeExercise, isTimerRunning]);

  // Handle timer completion
  useEffect(() => {
    const checkCompletion = (exercise: string, time: number) => {
      if (time === 0 && !completedExercises.includes(exercise)) {
        completeExercise(exercise);
      }
    };

    checkCompletion('breathing', timeLeft.breathing);
    checkCompletion('stretch', timeLeft.stretch);
    checkCompletion('visualization', timeLeft.visualization);
    checkCompletion('mindfulness', timeLeft.mindfulness);
  }, [timeLeft, completedExercises]);

  const toggleTimer = () => {
    if (!activeExercise) return;
    setIsTimerRunning(prev => ({
      ...prev,
      [activeExercise]: !prev[activeExercise as keyof TimerRunning]
    }));
  };

  const completeExercise = (exercise: string) => {
    if (!completedExercises.includes(exercise)) {
      setCompletedExercises(prev => [...prev, exercise]);
      unlockRandomWord();
      createConfetti();
    }
    setActiveExercise(null);
    setIsTimerRunning(prev => ({ ...prev, [exercise]: false }));
  };

  const unlockRandomWord = () => {
    const lockedIndices = quoteWords
      .map((_, i) => i)
      .filter(i => !unlockedWords.includes(i));
    
    if (lockedIndices.length > 0) {
      const randomIndex = lockedIndices[Math.floor(Math.random() * lockedIndices.length)];
      setUnlockedWords(prev => [...prev, randomIndex]);
    }
  };

  const createConfetti = () => {
    const newConfetti = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: Math.random() * width,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 3 + 2,
      size: Math.random() * 10 + 5,
      animation: new Animated.Value(0)
    }));
    
    newConfetti.forEach(item => {
      Animated.timing(item.animation, {
        toValue: height,
        duration: item.duration * 1000,
        useNativeDriver: true
      }).start();
    });
    
    setConfetti(newConfetti);
  };

  const handleGratitudeSubmit = () => {
    const items = gratitudeList.split('\n').filter(line => line.trim());
    if (items.length >= 3) {
      completeExercise('gratitude');
    } else {
      alert('Please list at least 3 things you\'re grateful for.');
    }
  };

  const handleJournalSubmit = () => {
    if (journalEntry.trim()) {
      completeExercise('journal');
    } else {
      alert('Please write something before completing.');
    }
  };

  const handleAffirmationSubmit = () => {
    if (affirmation.trim()) {
      completeExercise('affirmation');
    } else {
      alert('Please write an affirmation before completing.');
    }
  };

  const resetExercise = () => {
    setTimeLeft({
      breathing: 120,
      stretch: 180,
      visualization: 300,
      mindfulness: 300
    });
    setGratitudeList('');
    setJournalEntry('');
    setAffirmation('');
    setActiveExercise(null);
    setIsTimerRunning({
      breathing: false,
      stretch: false,
      visualization: false,
      mindfulness: false
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleAmbientSound = async () => {
    if (!audio) {
      console.warn('Audio not loaded yet');
      return;
    }
    
    try {
      if (isAmbientPlaying) {
        await audio.pauseAsync();
      } else {
        await audio.playAsync();
      }
      setIsAmbientPlaying(!isAmbientPlaying);
    } catch (error) {
      console.error('Failed to toggle sound:', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>MindWell</Text>
        <View style={styles.headerIcons}>
          <Ionicons name="notifications-outline" size={24} color="black" />
          <TouchableOpacity onPress={() => setShowProfileMenu(!showProfileMenu)}>
            <Image 
              source={require('../../assets/images/profile.png')} 
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>
        
        {showProfileMenu && (
          <View style={styles.profileMenu}>
            <TouchableOpacity style={styles.menuItem}>
              <Text>👤 Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text>🚪 Logout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Confetti */}
      {confetti.map(c => (
        <Animated.View
          key={c.id}
          style={[
            styles.confetti,
            {
              left: c.left,
              backgroundColor: c.color,
              width: c.size,
              height: c.size,
              transform: [{ translateY: c.animation }]
            }
          ]}
        />
      ))}

      <ScrollView contentContainerStyle={styles.content}>
        {/* Reward Container */}
        <View style={styles.rewardContainer}>
          <View style={styles.quote}>
            {quoteWords.map((word, i) => (
              <Text 
                key={i} 
                style={[
                  styles.word,
                  unlockedWords.includes(i) ? styles.unlockedWord : styles.lockedWord
                ]}
              >
                {word}
              </Text>
            ))}
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${(completedExercises.length / exercises.length) * 100}%` }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              {completedExercises.length}/{exercises.length} exercises completed
            </Text>
          </View>
        </View>

        {/* Exercises Grid */}
        <View style={styles.exercisesGrid}>
          {exercises.map(exercise => (
            <TouchableOpacity
              key={exercise.id}
              style={[
                styles.exerciseCard,
                completedExercises.includes(exercise.id) && styles.completedCard
              ]}
              onPress={() => {
                if (!completedExercises.includes(exercise.id)) {
                  setActiveExercise(exercise.id);
                  if (['breathing', 'stretch', 'visualization', 'mindfulness'].includes(exercise.id)) {
                    setIsTimerRunning(prev => ({ ...prev, [exercise.id]: true }));
                  }
                }
              }}
            >
              <Text style={styles.exerciseIcon}>{exercise.icon}</Text>
              <Text style={styles.exerciseTitle}>{exercise.title}</Text>
              <Text style={styles.exerciseDesc}>{exercise.desc}</Text>
              <Text style={styles.exercisePoints}>+1 word unlocked</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Exercise Modal */}
      <Modal
        visible={!!activeExercise}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity 
              style={styles.closeButton} 
              onPress={resetExercise}
            >
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>

            {/* Timer-based exercises */}
            {activeExercise && ['breathing', 'stretch', 'visualization', 'mindfulness'].includes(activeExercise) && (
              <>
                <Text style={styles.modalTitle}>
                  {exercises.find(e => e.id === activeExercise)?.title}
                </Text>
                <View style={styles.timerContainer}>
                  <Text style={styles.timerText}>
                    {formatTime(timeLeft[activeExercise as keyof TimeLeft])}
                  </Text>
                </View>
                <View style={styles.buttonGroup}>
                  <TouchableOpacity 
                    style={styles.button} 
                    onPress={toggleTimer}
                  >
                    <Text>{isTimerRunning[activeExercise as keyof TimerRunning] ? 'Pause' : 'Resume'}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.button} 
                    onPress={() => completeExercise(activeExercise)}
                  >
                    <Text>Complete Early</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {/* Gratitude Exercise */}
            {activeExercise === 'gratitude' && (
              <>
                <Text style={styles.modalTitle}>Gratitude List</Text>
                <Text style={styles.modalDesc}>
                  Practicing gratitude has been shown to improve mood, reduce stress, and increase overall happiness.
                </Text>
                <Text style={styles.sectionTitle}>Instructions:</Text>
                <Text>
                  1. Take a moment to reflect on your day{"\n"}
                  2. Write down 3 things you're grateful for{"\n"}
                  3. They can be big or small - a sunny day, a good meal, or a kind word{"\n"}
                  4. Try to really feel the gratitude as you write each one
                </Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  numberOfLines={4}
                  value={gratitudeList}
                  onChangeText={setGratitudeList}
                  placeholder="List 3 things you're grateful for..."
                />
                <TouchableOpacity 
                  style={styles.primaryButton}
                  onPress={handleGratitudeSubmit}
                >
                  <Text style={styles.buttonText}>Complete</Text>
                </TouchableOpacity>
              </>
            )}

            {/* Journal Exercise */}
            {activeExercise === 'journal' && (
              <>
                <Text style={styles.modalTitle}>Quick Journal</Text>
                <Text style={styles.modalDesc}>
                  Journaling helps process emotions, gain clarity, and reflect on your experiences.
                </Text>
                <Text style={styles.sectionTitle}>Prompt:</Text>
                <Text>What emotion am I feeling most strongly right now, and what might be causing it?</Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  numberOfLines={6}
                  value={journalEntry}
                  onChangeText={setJournalEntry}
                  placeholder="Reflect on your thoughts..."
                />
                <TouchableOpacity 
                  style={styles.primaryButton}
                  onPress={handleJournalSubmit}
                >
                  <Text style={styles.buttonText}>Complete</Text>
                </TouchableOpacity>
              </>
            )}

            {/* Visualization Exercise */}
            {activeExercise === 'visualization' && (
              <>
                <Text style={styles.modalTitle}>Guided Visualization</Text>
                <Text>
                  Close your eyes and visualize a peaceful place.{"\n"}
                  Imagine the sights, sounds, and smells.{"\n"}
                  Focus on your breathing and let go of tension.
                </Text>
              </>
            )}

            {/* Breathing Exercise */}
            {activeExercise === 'breathing' && (
              <>
                <Text style={styles.modalTitle}>Deep Breathing Exercise</Text>
                <Text style={styles.modalDesc}>
                  This simple breathing technique helps activate your parasympathetic nervous system, reducing stress and promoting relaxation.
                </Text>
                <Text style={styles.sectionTitle}>Steps:</Text>
                <Text>
                  1. Find a comfortable seated position{"\n"}
                  2. Place one hand on your chest and one on your belly{"\n"}
                  3. Inhale deeply through your nose for 4 seconds{"\n"}
                  4. Hold your breath for 2 seconds{"\n"}
                  5. Exhale slowly through your mouth for 6 seconds{"\n"}
                  6. Repeat for 2 minutes
                </Text>
              </>
            )}

            {/* Stretch Exercise */}
            {activeExercise === 'stretch' && (
              <>
                <Text style={styles.modalTitle}>Mindful Stretching</Text>
                <Text style={styles.modalDesc}>
                  These gentle stretches help release physical tension while bringing awareness to your body.
                </Text>
                <Text style={styles.sectionTitle}>Stretches:</Text>
                <Text>
                  1. Neck Rolls: Slowly roll your head in circles (30 seconds each direction){"\n"}
                  2. Shoulder Shrugs: Lift shoulders to ears, hold, then release (repeat 5 times){"\n"}
                  3. Side Stretch: Reach one arm overhead and lean to the side (30 seconds each side){"\n"}
                  4. Forward Fold: Bend at hips and let upper body hang (30 seconds){"\n"}
                  5. Seated Twist: Twist torso while seated (30 seconds each side)
                </Text>
              </>
            )}

            {/* Mindfulness Exercise */}
            {activeExercise === 'mindfulness' && (
              <>
                <Text style={styles.modalTitle}>Mindfulness Exercise</Text>
                <TouchableOpacity 
                  style={styles.soundButton}
                  onPress={toggleAmbientSound}
                >
                  <Text>{isAmbientPlaying ? '🔇 Pause Nature' : '🌿 Play Nature'}</Text>
                </TouchableOpacity>
                <Text>
                  Find a quiet space and sit comfortably.{"\n"}
                  Focus on your breath, inhaling and exhaling.{"\n"}
                  Notice any thoughts that arise, then let them go.{"\n"}
                  Continue for 5 minutes.{"\n"}
                  When you're ready, open your eyes.
                </Text>
              </>
            )}

            {/* Affirmation Exercise */}
            {activeExercise === 'affirmation' && (
              <>
                <Text style={styles.modalTitle}>Positive Affirmations</Text>
                <TextInput
                  style={styles.textArea}
                  multiline
                  numberOfLines={4}
                  value={affirmation}
                  onChangeText={setAffirmation}
                  placeholder="Write your daily affirmation..."
                />
                <TouchableOpacity 
                  style={styles.primaryButton}
                  onPress={handleAffirmationSubmit}
                >
                  <Text style={styles.buttonText}>Complete</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  brand: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  profileImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  profileMenu: {
    position: 'absolute',
    right: 15,
    top: 60,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
    zIndex: 1,
  },
  menuItem: {
    padding: 8,
  },
  confetti: {
    position: 'absolute',
    zIndex: 1000,
  },
  content: {
    padding: 15,
  },
  rewardContainer: {
    marginBottom: 20,
  },
  quote: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  word: {
    marginRight: 5,
    fontSize: 16,
  },
  unlockedWord: {
    color: 'black',
  },
  lockedWord: {
    color: '#ccc',
  },
  progressContainer: {
    marginTop: 10,
  },
  progressBar: {
    height: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B9D77',
  },
  progressText: {
    marginTop: 5,
    fontSize: 12,
    color: '#666',
  },
  exercisesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  exerciseCard: {
    width: '48%',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#f8f8f8',
  },
  completedCard: {
    opacity: 0.6,
  },
  exerciseIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  exerciseTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  exerciseDesc: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  exercisePoints: {
    fontSize: 10,
    color: '#8B9D77',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    padding: 5,
  },
  closeButtonText: {
    fontSize: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalDesc: {
    marginBottom: 15,
    color: '#666',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  timerContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  button: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginVertical: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  primaryButton: {
    backgroundColor: '#8B9D77',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  soundButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    alignSelf: 'flex-start',
    marginBottom: 15,
  },
});

export default Exercice;