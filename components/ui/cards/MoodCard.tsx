import { View, Text, Pressable } from 'react-native';
import { useMood } from '@context/MoodContext';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { moodOptions } from '@constants/moods';

export default function MoodCard() {
  const { moods } = useMood();
  const latestMood = moods.length > 0 ? moods[moods.length - 1] : null;
  const moodData = latestMood ? moodOptions.find(m => m.value === latestMood.mood) : null;

  return (
    <View style={[styles.card, { backgroundColor: moodData?.color || colors.lightGray }]}>
      {latestMood ? (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <MaterialCommunityIcons 
              name={moodData?.icon as any} 
              size={32} 
              color={colors.dark} 
            />
            <Text style={[styles.cardTitle, { marginLeft: 12 }]}>
              You're feeling {latestMood.mood}
            </Text>
          </View>
          {latestMood.notes && (
            <Text style={[styles.label, { marginTop: 8 }]}>
              "{latestMood.notes}"
            </Text>
          )}
        </>
      ) : (
        <Text style={styles.cardTitle}>Track your first mood</Text>
      )}
    </View>
  );
}