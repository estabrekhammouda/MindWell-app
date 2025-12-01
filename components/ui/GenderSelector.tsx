import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Gender } from '@/types/survey';
import { colors } from '@constants/colors';
import { styles as appStyles } from '@constants/styles';

interface GenderSelectorProps {
  value: Gender;
  onChange: (gender: Gender) => void;
  style?: object;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({
  value,
  onChange,
  style = {},
}) => {
  return (
    <View style={[localStyles.container, style]}>
      <View style={localStyles.options}>
        <TouchableOpacity
          style={[
            localStyles.option,
            value === 'male' && localStyles.selectedOption
          ]}
          onPress={() => onChange('male')}
        >
          <View style={[localStyles.iconContainer, localStyles.male]}>
            <Text style={localStyles.icon}>♂</Text>
          </View>
          <Text style={appStyles.optionText}>Male</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            localStyles.option,
            value === 'female' && localStyles.selectedOption
          ]}
          onPress={() => onChange('female')}
        >
          <View style={[localStyles.iconContainer, localStyles.female]}>
            <Text style={localStyles.icon}>♀</Text>
          </View>
          <Text style={appStyles.optionText}>Female</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const localStyles = StyleSheet.create({
  container: {
    width: '100%',
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  option: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  selectedOption: {
    borderColor: colors.primary,
    backgroundColor: '#e6f2ff',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  male: {
    backgroundColor: '#d4e6ff',
  },
  female: {
    backgroundColor: '#ffd4e8',
  },
  icon: {
    fontSize: 20,
  },
});

export default GenderSelector;