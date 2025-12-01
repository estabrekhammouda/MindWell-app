import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';
import { MaterialIcons } from '@expo/vector-icons';

export default function NotFoundScreen() {
  return (
    <View style={[styles.container, { justifyContent: 'center' }]}>
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <MaterialIcons name="error-outline" size={64} color={colors.danger} />
        <Text style={[styles.cardTitle, { marginTop: 16 }]}>
          Page Not Found
        </Text>
        <Text style={[styles.label, { textAlign: 'center', marginTop: 8 }]}>
          The page you're looking for doesn't exist or has been moved.
        </Text>
      </View>
      
      <Link href="/" asChild>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.buttonText}>Go to Home</Text>
        </Pressable>
      </Link>
    </View>
  );
}