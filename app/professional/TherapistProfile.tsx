import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  Modal,
  TextInput,
  StyleSheet 
} from 'react-native';
import { Link } from 'expo-router';

type Therapist = {
  name: string;
  role: string;
  bio: string;
  licenseNumber: string;
  email: string;
  yearsOfExperience: number;
  specializations: string[];
  profilePicture: string;
};

const TherapistProfile = () => {
  const [therapist, setTherapist] = useState<Therapist>({
    name: 'Dr. Jessica Rabbit',
    role: 'Therapist',
    bio: 'Specialized in cognitive behavioral therapy...',
    licenseNumber: 'PSY12345',
    email: 'michael.chen@mindwell.com',
    yearsOfExperience: 15,
    specializations: ['Anxiety', 'Depression', 'CBT'],
    profilePicture: 'assets/images/therapist.webp',
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editField, setEditField] = useState<keyof Therapist>('bio');
  const [editValue, setEditValue] = useState('');

  const handleProfileUpdate = (field: keyof Therapist, value: string | string[] | number) => {
    setTherapist(prev => ({ ...prev, [field]: value }));
  };

  const handleEditClick = (field: keyof Therapist, currentValue: string) => {
    setEditField(field);
    setEditValue(currentValue);
    setShowEditModal(true);
  };

  const ProfileInfoItem = ({ label, value, onEdit }: { label: string, value: string, onEdit: () => void }) => (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <View style={styles.infoValueContainer}>
        <Text style={styles.infoValue}>{value}</Text>
        <TouchableOpacity onPress={onEdit} style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header and Content */}
      <ScrollView>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image 
            source={{ uri: therapist.profilePicture }}
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>{therapist.name}</Text>
          <Text style={styles.profileRole}>{therapist.role}</Text>
        </View>

        {/* Personal Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <ProfileInfoItem 
            label="Full Name" 
            value={therapist.name}
            onEdit={() => handleEditClick('name', therapist.name)}
          />
          <ProfileInfoItem 
            label="Email" 
            value={therapist.email}
            onEdit={() => handleEditClick('email', therapist.email)}
          />
          <ProfileInfoItem 
            label="License Number" 
            value={therapist.licenseNumber}
            onEdit={() => handleEditClick('licenseNumber', therapist.licenseNumber)}
          />
          <ProfileInfoItem 
            label="Years of Experience" 
            value={therapist.yearsOfExperience.toString()}
            onEdit={() => handleEditClick('yearsOfExperience', therapist.yearsOfExperience.toString())}
          />
          <ProfileInfoItem 
            label="Bio" 
            value={therapist.bio}
            onEdit={() => handleEditClick('bio', therapist.bio)}
          />
        </View>

        {/* Specializations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Specializations</Text>
          {therapist.specializations.map((spec, index) => (
            <View key={index} style={styles.specializationItem}>
              <Text style={styles.specializationText}>{spec}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => setShowDeleteModal(true)}
          >
            <Text style={styles.actionButtonText}>Delete Account</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.actionButton, styles.logoutButton]}
            onPress={() => setShowLogoutModal(true)}
          >
            <Text style={styles.actionButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Delete Account Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showDeleteModal}
        onRequestClose={() => setShowDeleteModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Delete Account</Text>
            <Text style={styles.modalText}>Are you sure you want to delete your account?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowDeleteModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={() => {
                  console.log("Account deleted");
                  setShowDeleteModal(false);
                }}
              >
                <Text style={styles.modalButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Edit Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showEditModal}
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit {editField}</Text>
            <TextInput
              style={styles.editInput}
              value={editValue}
              onChangeText={setEditValue}
              multiline={editField === 'bio'}
              numberOfLines={editField === 'bio' ? 4 : 1}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowEditModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={() => {
                  handleProfileUpdate(editField, editValue);
                  setShowEditModal(false);
                }}
              >
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileSection: {
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  profileRole: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  infoItem: {
    marginBottom: 15,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  infoValueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoValue: {
    fontSize: 16,
    flex: 1,
  },
  editButton: {
    padding: 5,
    borderRadius: 5,
    backgroundColor: '#f0f0f0',
  },
  editButtonText: {
    color: '#8B9D77',
    fontSize: 14,
  },
  specializationItem: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  specializationText: {
    fontSize: 16,
  },
  actionsContainer: {
    padding: 20,
  },
  actionButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  deleteButton: {
    backgroundColor: '#ff6b6b',
  },
  logoutButton: {
    backgroundColor: '#8B9D77',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
    minHeight: 50,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  confirmButton: {
    backgroundColor: '#8B9D77',
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default TherapistProfile;