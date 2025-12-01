import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '@context/AuthContext';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';

export default function TherapistSignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const router = useRouter();

  const handleSignup = async () => {
    try {
      await register({
        name,
        email,
        password,
        type: 'therapist',
      });
      router.replace('/professional/onboarding');
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.cardTitle}>Create Therapist Account</Text>
      
      {error && <Text style={{ color: colors.danger, marginBottom: 16 }}>{error}</Text>}
      
      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.textInput}
        value={name}
        onChangeText={setName}
        placeholder="Enter your full name"
      />
      
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.textInput}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.textInput}
        value={password}
        onChangeText={setPassword}
        placeholder="Create a password"
        secureTextEntry
      />
      
      <Text style={styles.label}>Specialty</Text>
      <Picker
        selectedValue={specialty}
        onValueChange={(itemValue) => setSpecialty(itemValue)}
        style={styles.textInput}
      >
        <Picker.Item label="Select your specialty" value="" />
        <Picker.Item label="Clinical Psychology" value="Clinical Psychology" />
        <Picker.Item label="Counseling" value="Counseling" />
        <Picker.Item label="Psychiatry" value="Psychiatry" />
        <Picker.Item label="Social Work" value="Social Work" />
      </Picker>
      
      <Text style={styles.label}>License Number</Text>
      <TextInput
        style={styles.textInput}
        value={licenseNumber}
        onChangeText={setLicenseNumber}
        placeholder="Enter your license number"
      />
      
      <Pressable 
        style={styles.primaryButton} 
        onPress={handleSignup}
        disabled={!name || !email || !password || !specialty || !licenseNumber}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </Pressable>
      
      <Link href="/login" asChild>
        <Pressable style={styles.outlineButton}>
          <Text style={[styles.buttonText, { color: colors.primary }]}>
            Already have an account? Login
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}