import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '@context/AuthContext';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';
import GenderSelector from '@components/ui/GenderSelector';
import { Gender } from '@/types/survey';

export default function UserSignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState<Gender>(null);
  const [localError, setLocalError] = useState('');
  const { register, isLoading, error } = useAuth();
  const router = useRouter();

  const handleSignup = async () => {
    if (!name || !email || !password || !gender) {
      setLocalError('All fields are required');
      return;
    }
    
    try {
      await register({
        name,
        email,
        password,
        gender,
        type: 'user',
      });
      
      // Navigate to survey after successful registration
      router.push('/survey');
    } catch (err) {
      // Error is already handled in AuthContext
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Create User Account</Text>
        
        {(error || localError) && (
          <Text style={{ color: colors.danger, marginBottom: 16 }}>
            {error || localError}
          </Text>
        )}
        
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.textInput}
          value={name}
          onChangeText={setName}
          placeholder="Enter your full name"
          autoCapitalize="words"
          placeholderTextColor={colors.gray}
        />
        
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.textInput}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          placeholderTextColor={colors.gray}
        />
        
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.textInput}
          value={password}
          onChangeText={setPassword}
          placeholder="Create a password (min 8 characters)"
          secureTextEntry
          minLength={8}
          placeholderTextColor={colors.gray}
        />
        
        <Text style={styles.label}>Gender</Text>
        <GenderSelector 
          value={gender} 
          onChange={setGender} 
          style={{ marginBottom: 20 }}
        />
        
        <Pressable 
          style={[
            styles.primaryButton, 
            (!name || !email || !password || !gender) && styles.disabledButton
          ]} 
          onPress={handleSignup}
          disabled={!name || !email || !password || !gender || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Sign Up</Text>
          )}
        </Pressable>
        
        <Link href="/auth/login" asChild>
          <Pressable style={styles.outlineButton}>
            <Text style={styles.outlineButtonText}>
              Already have an account? Login
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}