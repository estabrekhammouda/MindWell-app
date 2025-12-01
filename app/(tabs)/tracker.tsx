import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  Alert,
  Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Slider from '@react-native-community/slider';

interface MoodEntry {
  date: string;
  mood: string;
  intensity: number;
  notes: string;
}

interface MoodTrackerProps {
  moodHistory?: MoodEntry[];
  onAddMood: (entry: MoodEntry) => void;
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ moodHistory = [], onAddMood }) => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [intensity, setIntensity] = useState<number>(3);
  const [notes, setNotes] = useState<string>('');
  const navigation = useNavigation();

  // Current month data
  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  const today = new Date().getDate();

  // Mood statistics calculations
  const moodStats = moodHistory.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const totalEntries = moodHistory.length;
  const averageIntensity = totalEntries > 0 
    ? moodHistory.reduce((sum, entry) => sum + entry.intensity, 0) / totalEntries
    : 0;

  // Best/worst day calculations
  const bestDay = moodHistory.length > 0 
    ? moodHistory.reduce((prev, current) => (prev.intensity > current.intensity) ? prev : current)
    : null;
  const worstDay = moodHistory.length > 0 
    ? moodHistory.reduce((prev, current) => (prev.intensity < current.intensity) ? prev : current)
    : null;

  const handleSubmit = () => {
    if (!selectedMood) return;

    const newEntry: MoodEntry = {
      date: new Date().toISOString(),
      mood: selectedMood,
      intensity: intensity,
      notes: notes
    };

    onAddMood(newEntry);
    setSelectedMood(null);
    setIntensity(3);
    setNotes('');
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const days = [];
    const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay();

    // Empty days for start of month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<View key={`empty-${i}`} style={styles.calendarDay} />);
    }

    // Actual days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEntry = moodHistory.find(entry => {
        const entryDate = new Date(entry.date);
        return entryDate.getDate() === day && 
               entryDate.getMonth() === new Date().getMonth() &&
               entryDate.getFullYear() === new Date().getFullYear();
      });

      const isToday = day === today;
      const hasEntry = !!dayEntry;
      const moodClass = dayEntry ? dayEntry.mood : '';

      days.push(
        <TouchableOpacity
          key={`day-${day}`}
          style={[
            styles.calendarDay,
            styles[moodClass as keyof typeof styles],
            hasEntry && styles.hasEntry,
            isToday && styles.today
          ]}
          onPress={() => hasEntry && Alert.alert(
            `Mood on ${day}`,
            `${dayEntry.mood} (${dayEntry.intensity}/5)`
          )}
        >
          <Text style={styles.calendarDayText}>{day}</Text>
        </TouchableOpacity>
      );
    }

    return days;
  };

  const moodOptions = [
    { mood: 'happy', icon: '😊' },
    { mood: 'sad', icon: '😢' },
    { mood: 'angry', icon: '😠' },
    { mood: 'neutral', icon: '😐' },
    { mood: 'excited', icon: '😆' }
  ];

  const renderMoodEntry = ({ item }: { item: MoodEntry }) => (
    <View style={[styles.historyCard, styles[item.mood as keyof typeof styles]]}>
      <View style={styles.historyCardHeader}>
        <View>
          <Text style={styles.historyCardTitle}>
            {item.mood.charAt(0).toUpperCase() + item.mood.slice(1)} (Intensity: {item.intensity}/5)
          </Text>
          <Text style={styles.historyCardDate}>
            {new Date(item.date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'short', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </Text>
        </View>
        <Text style={styles.historyCardEmoji}>{item.mood === 'excited' ? '😂' : moodOptions.find(m => m.mood === item.mood)?.icon}</Text>
      </View>
      {item.notes && <Text style={styles.historyCardNotes}>{item.notes}</Text>}
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Main Content */}
      <View style={styles.contentContainer}>
        {/* Mood Selection */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>How are you feeling today?</Text>
          <Text style={styles.cardSubtitle}>Select your current mood</Text>
          
          <View style={styles.moodOptionsContainer}>
            {moodOptions.map(({ mood, icon }) => (
              <TouchableOpacity 
                key={mood}
                style={[
                  styles.moodOption, 
                  styles[mood as keyof typeof styles], 
                  selectedMood === mood && styles.selectedMood
                ]}
                onPress={() => setSelectedMood(mood)}
              >
                <Text style={styles.moodEmoji}>{icon}</Text>
                <Text style={styles.moodLabel}>
                  {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {/* Mood Intensity */}
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderLabel}>
              Mood Intensity: {intensity}/5
            </Text>
            <Slider
              style={styles.slider}
              minimumValue={1}
              maximumValue={5}
              step={1}
              value={intensity}
              onValueChange={setIntensity}
              minimumTrackTintColor="#4a90e2"
              maximumTrackTintColor="#d3d3d3"
              thumbTintColor="#4a90e2"
            />
          </View>
          
          {/* Notes */}
          <View style={styles.notesContainer}>
            <Text style={styles.notesLabel}>Add notes (optional)</Text>
            <TextInput
              style={styles.notesInput}
              multiline
              numberOfLines={3}
              placeholder="What's influencing your mood today?"
              value={notes}
              onChangeText={setNotes}
              placeholderTextColor="#999"
            />
          </View>
          
          {/* Submit Button */}
          <TouchableOpacity
            style={[styles.submitButton, !selectedMood && styles.disabledButton]}
            onPress={handleSubmit}
            disabled={!selectedMood}
          >
            <Text style={styles.submitButtonText}>Save Mood Entry</Text>
          </TouchableOpacity>
        </View>
        
        {/* Mood History */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Mood Entries</Text>
          
          {moodHistory.length > 0 ? (
            <FlatList
              data={[...moodHistory].reverse()}
              renderItem={renderMoodEntry}
              keyExtractor={(item, index) => index.toString()}
              scrollEnabled={false}
            />
          ) : (
            <Text style={styles.emptyText}>No mood entries yet. Track your first mood above!</Text>
          )}
        </View>
        
        {/* Mood Calendar */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mood Calendar</Text>
          <Text style={styles.cardSubtitle}>{currentMonth}</Text>
          
          {/* Calendar Grid */}
          <View style={styles.calendarGrid}>
            {/* Weekday headers */}
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <Text key={`weekday-${index}`} style={styles.calendarWeekday}>{day}</Text>
            ))}
            
            {generateCalendarDays()}
          </View>
        </View>
        
        {/* Mood Statistics */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Monthly Mood Statistics</Text>
          
          {totalEntries > 0 ? (
            <>
              {/* Mood Distribution */}
              <View style={styles.statsContainer}>
                {Object.entries(moodStats).map(([mood, count]) => (
                  <View key={mood} style={styles.statItem}>
                    <View style={styles.statHeader}>
                      <Text style={styles.statLabel}>
                        {mood.charAt(0).toUpperCase() + mood.slice(1)}
                      </Text>
                      <Text style={styles.statValue}>
                        {Math.round((count / totalEntries) * 100)}%
                      </Text>
                    </View>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill,
                          { 
                            width: `${(count / totalEntries) * 100}%`,
                            backgroundColor: getMoodColor(mood)
                          }
                        ]}
                      />
                    </View>
                  </View>
                ))}
              </View>
              
              {/* Average Mood */}
              <View style={styles.averageContainer}>
                <Text style={styles.averageLabel}>Average Mood Intensity</Text>
                <Text style={styles.averageValue}>
                  {averageIntensity.toFixed(1)} <Text style={styles.averageSmall}>/ 5</Text>
                </Text>
              </View>
              
              {/* Best/Worst Days */}
              <View style={styles.daysContainer}>
                <View style={styles.dayItem}>
                  <Text style={styles.dayLabel}>Best Day</Text>
                  {bestDay && (
                    <>
                      <Text style={styles.dayDate}>
                        {new Date(bestDay.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </Text>
                      <Text style={styles.dayMood}>
                        {bestDay.mood.charAt(0).toUpperCase() + bestDay.mood.slice(1)} ({bestDay.intensity}/5)
                      </Text>
                    </>
                  )}
                </View>
                <View style={styles.dayItem}>
                  <Text style={styles.dayLabel}>Worst Day</Text>
                  {worstDay && (
                    <>
                      <Text style={styles.dayDate}>
                        {new Date(worstDay.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </Text>
                      <Text style={styles.dayMood}>
                        {worstDay.mood.charAt(0).toUpperCase() + worstDay.mood.slice(1)} ({worstDay.intensity}/5)
                      </Text>
                    </>
                  )}
                </View>
              </View>
            </>
          ) : (
            <Text style={styles.emptyText}>No data available yet. Track your mood to see statistics.</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

// Helper function to get mood colors
const getMoodColor = (mood: string): string => {
  const colors = {
    happy: '#4CAF50',
    sad: '#2196F3',
    angry: '#F44336',
    neutral: '#9E9E9E',
    excited: '#FFC107'
  };
  return colors[mood as keyof typeof colors] || '#9E9E9E';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  contentContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 16,
  },
  moodOptionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  moodOption: {
    alignItems: 'center',
    padding: 8,
    borderRadius: 50,
    width: 60,
    height: 60,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedMood: {
    borderWidth: 2,
    borderColor: '#4a90e2',
    borderRadius: 50,
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  moodLabel: {
    fontSize: 12,
  },
  happy: {
    backgroundColor: '#E8F5E9',
    borderRadius: 50,
  },
  sad: {
    backgroundColor: '#E3F2FD',
    borderRadius: 50,
  },
  angry: {
    backgroundColor: '#FFEBEE',
    borderRadius: 50,
  },
  neutral: {
    backgroundColor: '#FAFAFA',
    borderRadius: 50,
  },
  excited: {
    backgroundColor: '#FFF8E1',
    borderRadius: 50,
  },
  sliderContainer: {
    marginVertical: 16,
  },
  sliderLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  notesContainer: {
    marginVertical: 16,
  },
  notesLabel: {
    fontSize: 16,
    marginBottom: 8,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    minHeight: 80,
    textAlignVertical: 'top',
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#4a90e2',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 16,
  },
  disabledButton: {
    backgroundColor: '#cccccc',
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  historyCard: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  historyCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyCardTitle: {
    fontWeight: 'bold',
  },
  historyCardDate: {
    color: '#6c757d',
    fontSize: 12,
  },
  historyCardEmoji: {
    fontSize: 20,
  },
  historyCardNotes: {
    marginTop: 8,
    color: '#333',
  },
  emptyText: {
    color: '#6c757d',
    textAlign: 'center',
    marginVertical: 16,
  },
  statsContainer: {
    marginVertical: 16,
  },
  statItem: {
    marginBottom: 12,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#333',
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e9ecef',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  averageContainer: {
    marginVertical: 16,
  },
  averageLabel: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
  },
  averageValue: {
    fontSize: 24,
    color: '#4CAF50',
  },
  averageSmall: {
    fontSize: 16,
    color: '#6c757d',
  },
  daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  dayItem: {
    width: '48%',
  },
  dayLabel: {
    color: '#6c757d',
    fontSize: 14,
    marginBottom: 4,
  },
  dayDate: {
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  dayMood: {
    fontSize: 14,
    color: '#333',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  calendarWeekday: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    color: '#6c757d',
    marginBottom: 8,
  },
  calendarDay: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderRadius: 4,
  },
  calendarDayText: {
    fontSize: 12,
  },
  hasEntry: {
    borderWidth: 2,
    borderColor: '#4a90e2',
  },
  today: {
    backgroundColor: '#e3f2fd',
  },
});

export default MoodTracker;