import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';

type TherapistProfile = {
  name: string;
  email: string;
  bio: string;
  yearsOfExperience: number;
  specializations: string[];
};

const EditTherapist = () => {
  const [therapist, setTherapist] = useState<TherapistProfile>({
    name: 'Dr. Jessica Rabbit',
    email: 'therapist@mindwell.com',
    bio: 'Specialized in cognitive behavioral therapy...',
    yearsOfExperience: 15,
    specializations: ['Anxiety', 'Depression']
  });

  const handleSave = () => {
    console.log('Profile updated:', therapist);
    router.back(); // Go back to previous screen
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>Edit Profile</Text>
        
        <TextInput
          style={styles.input}
          value={therapist.name}
          onChangeText={(text) => setTherapist({...therapist, name: text})}
          placeholder="Full Name"
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          value={therapist.bio}
          onChangeText={(text) => setTherapist({...therapist, bio: text})}
          placeholder="Bio"
          multiline
        />

        <Button title="Save Changes" onPress={handleSave} />
      </ScrollView>
    </View>
  );
};

// Move styles directly into the component file
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    fontSize: 16
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top'
  }
});

export default EditTherapist;