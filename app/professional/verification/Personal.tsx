import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

interface RegisterData {
  name: string;
  email: string;
  password: string;
  type: 'user' | 'therapist';
  gender: string;
  age: number;
}

const Personal = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const { register } = useAuth();

  const handleSubmit = async () => {
    if (!name || !email || !password || !gender || !age) {
      setError('Please fill all fields');
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    try {
      const userData: RegisterData = { 
        name, 
        email, 
        password, 
        type: 'user', 
        gender, 
        age: parseInt(age) 
      };
      await register(userData);
      router.push('/survey');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
      Alert.alert('Error', err.message || 'Registration failed');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <View style={styles.mainCard}>
          <View style={styles.cardBody}>
            <Text style={styles.formTitle}>Personal Information</Text>
            
            {error && <Text style={styles.errorText}>{error}</Text>}

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Full Name</Text>
              <TextInput
                style={styles.customInput}
                value={name}
                onChangeText={setName}
                placeholder="Enter your full name"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Email</Text>
              <TextInput
                style={styles.customInput}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                placeholder="Enter your email"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Password</Text>
              <TextInput
                style={styles.customInput}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder="Enter your password"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Gender</Text>
              <View style={styles.customSelect}>
                <TextInput
                  style={styles.customInput}
                  value={gender}
                  onChangeText={setGender}
                  placeholder="Select Gender"
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Age</Text>
              <TextInput
                style={styles.customInput}
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
                placeholder="Enter your age"
              />
            </View>

            <Pressable style={styles.customButton} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Continue</Text>
            </Pressable>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>
                Already have an account?{' '}
                <Link href="/login" style={styles.loginLink}>
                  <Text style={styles.loginLinkText}>Login</Text>
                </Link>
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f0eb',
  },
  contentWrapper: {
    maxWidth: 1000,
    width: '100%',
    alignSelf: 'center',
  },
  mainCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardBody: {
    padding: 20,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  formGroup: {
    marginBottom: 15,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
    color: '#333',
  },
  customInput: {
    backgroundColor: '#eaeaea',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  customSelect: {
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  customButton: {
    backgroundColor: '#c8e6c9',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  loginText: {
    color: '#666',
  },
  loginLink: {
    marginLeft: 5,
  },
  loginLinkText: {
    color: '#8B9D77',
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginBottom: 15,
    textAlign: 'center',
  },
});

export default Personal;