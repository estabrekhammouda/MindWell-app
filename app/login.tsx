import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

export default function SignUpScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to MindWell</Text>
      <Text style={styles.subtitle}>Let’s get started on your journey to better mental health</Text>

      <Text style={styles.label}>Email</Text> 
      <TextInput placeholder="Enter your email" style={styles.input} placeholderTextColor="#999" />

      <Text style={styles.label}>Password</Text>
      <TextInput placeholder="Create password" secureTextEntry style={styles.input} placeholderTextColor="#999" />

      <Text style={styles.label}>Confirm Password</Text>
      <TextInput placeholder="Confirm password" secureTextEntry style={styles.input} placeholderTextColor="#999" />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign Up</Text>
        <Icon name="arrow-right" size={18} color="#000" />
      </TouchableOpacity>

      <Text style={styles.note}>After signing up, you’ll take a quick mental health assessment.</Text>

      <Text style={styles.link}>Don’t have an account? <Text style={styles.linkHighlight}>Sign up here</Text></Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F5F2ED',
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#CBEAD3',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 14,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    marginRight: 6,
    fontWeight: '600',
  },
  note: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    marginBottom: 16,
  },
  link: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
  },
  linkHighlight: {
    color: '#7CC59B',
  },
});
