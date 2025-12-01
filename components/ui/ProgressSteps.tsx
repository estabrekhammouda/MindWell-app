import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@constants/colors';

interface Step {
  label: string;
  completed?: boolean;
  active?: boolean;
}

interface ProgressStepsProps {
  steps: Step[];
}

export default function ProgressSteps({ steps }: ProgressStepsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.stepsContainer}>
        {steps.map((step, index) => (
          <View key={index} style={styles.stepWrapper}>
            <View style={[
              styles.step,
              step.completed && { backgroundColor: colors.primary },
              step.active && { borderColor: colors.primary, borderWidth: 2 }
            ]}>
              {step.completed && (
                <Text style={styles.stepText}>✓</Text>
              )}
            </View>
            <Text style={[
              styles.stepLabel,
              (step.completed || step.active) && { color: colors.primary }
            ]}>
              {step.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  stepsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stepWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  step: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepText: {
    color: colors.white,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
  },
});