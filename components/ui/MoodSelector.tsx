import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { moodOptions } from '@constants/moods';
import { colors } from '@constants/colors';
import { MoodType } from '@constants/moods';

interface MoodSelectorProps {
  selectedValue: MoodType | null;
  onSelect: (mood: MoodType) => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedValue, onSelect }) => {
  return (
    <View style={styles.container}>
      <View style={styles.optionsContainer}>
        {moodOptions.map((option) => (
          <Pressable
            key={option.value}
            onPress={() => onSelect(option.value)}
            style={[
              styles.option,
              selectedValue === option.value && {
                backgroundColor: option.color,
                transform: [{ scale: 1.1 }],
                borderWidth: 1,
                borderColor: colors.primary
              }
            ]}
          >
            <MaterialCommunityIcons 
              name={option.icon as any} 
              size={32} 
              color={selectedValue === option.value ? colors.dark : colors.gray}
            />
            <Text style={[
              styles.label,
              selectedValue === option.value && { color: colors.dark }
            ]}>
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
  },
  option: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    backgroundColor: colors.lightGray,
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
  },
});

export default MoodSelector;