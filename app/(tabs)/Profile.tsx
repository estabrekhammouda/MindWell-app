import React, { useState } from 'react';
import { View, Text, Pressable, Image, ScrollView, Dimensions, Alert } from 'react-native';
import { useAuth } from '@context/AuthContext';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { BarChart } from 'react-native-chart-kit';
import { useNavigation } from '@react-navigation/native';
import Modal from 'react-native-modal';
import { userStyles, ProfileData, MoodEntry } from '@constants/exercices';

const ProfileScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const navigation = useNavigation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    name: user?.name || 'UserName',
    role: 'User',
    bio: 'UserBio',
    email: user?.email || 'UserName@mindwell.com',
    phoneNumber: 'XXXXXXXXX',
    profilePicture: require('@assets/images/therapist.webp'),
  });

  // Get screen dimensions
  const screenWidth = Dimensions.get('window').width;
  const isSmallScreen = screenWidth < 375;
  const isMediumScreen = screenWidth >= 375 && screenWidth < 768;
  const isLargeScreen = screenWidth >= 768;

  // Mock mood history data
  const moodHistory: MoodEntry[] = [
    { mood: 'Happy', intensity: 4, date: '2023-05-01', notes: 'Feeling great today!' },
    { mood: 'Sad', intensity: 2, date: '2023-05-02', notes: 'Not my best day' },
    { mood: 'Excited', intensity: 5, date: '2023-05-03' },
    { mood: 'Anxious', intensity: 3, date: '2023-05-04', notes: 'Work stress' },
    { mood: 'Content', intensity: 4, date: '2023-05-05' },
  ];

  const displayMoodHistory = moodHistory.slice(-5).map(entry => entry.intensity);
  const moodDates = moodHistory.slice(-5).map(entry => 
    new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  );

  const chartData = {
    labels: moodDates,
    datasets: [
      {
        data: displayMoodHistory,
        colors: [
          (opacity = 1) => `rgba(200, 230, 201, ${opacity})`,
          (opacity = 1) => `rgba(255, 213, 206, ${opacity})`,
          (opacity = 1) => `rgba(174, 214, 241, ${opacity})`,
          (opacity = 1) => `rgba(255, 213, 206, ${opacity})`,
          (opacity = 1) => `rgba(174, 214, 241, ${opacity})`,
        ]
      }
    ]
  };

  const chartConfig = {
    backgroundColor: '#F5F0EB',
    backgroundGradientFrom: '#F5F0EB',
    backgroundGradientTo: '#F5F0EB',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: "#333333"
    }
  };

  const handleProfileUpdate = (field: keyof ProfileData, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleLogout = () => {
    try {
      logout();
      setShowLogoutModal(false);
      navigation.navigate('Landing' as never);
    } catch (error) {
      Alert.alert('Error', 'Failed to logout. Please try again.');
    }
  };

  const handleDeleteAccount = () => {
    try {
      console.log("Account deletion confirmed");
      setShowDeleteModal(false);
      navigation.navigate('Landing' as never);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete account. Please try again.');
    }
  };

  const handleEditName = () => {
    Alert.prompt(
      'Edit Name',
      'Enter your new name:',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Save',
          onPress: (name) => {
            if (name) handleProfileUpdate('name', name);
          },
        },
      ],
      'plain-text',
      profileData.name
    );
  };

  return (
    <ScrollView style={userStyles.container} contentContainerStyle={userStyles.scrollContent}>
      {/* Navbar */}
      <View style={userStyles.navbar}>
        <Text style={userStyles.navbarTitle}>MindWell</Text>
        <Feather name="bell" size={24} color="#333333" />
      </View>

      {/* Main Content */}
      <View style={[userStyles.mainContent, isLargeScreen && { flexDirection: 'row' }]}>
        {/* Left Column - Only shown on larger screens */}
        {isLargeScreen && (
          <View style={userStyles.leftColumn}>
            <View style={[userStyles.card, userStyles.profileCard]}>
              <Image
                source={profileData.profilePicture}
                style={userStyles.profileImage}
              />
              <Text style={[userStyles.cardTitle, { marginBottom: 4 }]}>{profileData.name}</Text>
              <Text style={[userStyles.label, { marginBottom: 16 }]}>{profileData.role}</Text>
              <Pressable 
                style={[userStyles.button, { backgroundColor: '#C8E6C9' }]}
                onPress={() => console.log("Change profile picture")}
              >
                <Text style={[userStyles.buttonText, { color: '#333333' }]}>Change profile picture</Text>
              </Pressable>
            </View>

            {/* Sidebar Menu */}
            <View style={userStyles.card}>
              <Pressable 
                style={[userStyles.menuItem, { backgroundColor: '#E8F5E9', borderLeftWidth: 4, borderLeftColor: '#4CAF50' }]}
              >
                <MaterialIcons name="person" size={20} color="#4CAF50" />
                <Text style={[userStyles.menuText, { fontWeight: '500' }]}>My Profile</Text>
              </Pressable>
              
              <Pressable 
                style={userStyles.menuItem}
                onPress={() => console.log("Reset password clicked")}
              >
                <MaterialIcons name="lock" size={20} color="#607D8B" />
                <Text style={userStyles.menuText}>Reset password</Text>
              </Pressable>
              
              <Pressable 
                style={userStyles.menuItem}
                onPress={() => setShowDeleteModal(true)}
              >
                <MaterialIcons name="delete" size={20} color="#E53935" />
                <Text style={userStyles.menuText}>Delete account</Text>
              </Pressable>
              
              <Pressable 
                style={userStyles.menuItem}
                onPress={() => setShowLogoutModal(true)}
              >
                <MaterialIcons name="logout" size={20} color="#FF9800" />
                <Text style={userStyles.menuText}>Log Out</Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Right Column */}
        <View style={isLargeScreen ? userStyles.rightColumn : { width: '100%' }}>
          {/* Personal Information */}
          <View style={[userStyles.card, { position: 'relative', marginBottom: 16 }]}>
            <Pressable 
              style={{ position: 'absolute', top: 16, right: 16 }}
              onPress={handleEditName}
            >
              <Feather name="edit" size={20} color="#6B7280" />
            </Pressable>
            <Text style={[userStyles.cardTitle, { marginBottom: 16 }]}>Personal Information</Text>
            <View style={{ flexDirection: isLargeScreen ? 'row' : 'column', flexWrap: 'wrap' }}>
              <View style={[userStyles.infoField, isLargeScreen && { width: '50%' }]}>
                <Text style={userStyles.label}>Full Name:</Text>
                <Text style={userStyles.text}>{profileData.name}</Text>
              </View>
              <View style={[userStyles.infoField, isLargeScreen && { width: '50%' }]}>
                <Text style={userStyles.label}>Phone Number:</Text>
                <Text style={userStyles.text}>{profileData.phoneNumber}</Text>
              </View>
              <View style={[userStyles.infoField, isLargeScreen && { width: '50%' }]}>
                <Text style={userStyles.label}>Bio:</Text>
                <Text style={userStyles.text}>{profileData.bio}</Text>
              </View>
              <View style={[userStyles.infoField, isLargeScreen && { width: '50%' }]}>
                <Text style={userStyles.label}>Email:</Text>
                <Text style={userStyles.text}>{profileData.email}</Text>
              </View>
            </View>
          </View>

          {/* Mood Tracker History */}
          <View style={userStyles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
              <Text style={userStyles.cardTitle}>Mood Tracker History</Text>
              <Pressable 
                style={[userStyles.button, { backgroundColor: '#C8E6C9', paddingHorizontal: 16 }]}
                onPress={() => navigation.navigate('MoodTracker' as never)}
              >
                <Text style={[userStyles.buttonText, { color: '#333333' }]}>View Full History</Text>
              </Pressable>
            </View>
            
            <BarChart
              data={chartData}
              width={isLargeScreen ? screenWidth * 0.5 : screenWidth * 0.9}
              height={220}
              yAxisLabel=""
              yAxisSuffix=""
              yAxisInterval={1}
              chartConfig={chartConfig}
              fromZero
              showBarTops={false}
              withCustomBarColorFromData={true}
              flatColor={true}
              style={{
                marginVertical: 8,
                borderRadius: 16,
                alignSelf: 'center'
              }}
            />
            
            <View style={{ marginTop: 16 }}>
              <Text style={userStyles.label}>
                Latest entry: {moodHistory[moodHistory.length - 1].mood} ({moodHistory[moodHistory.length - 1].intensity}/5)
              </Text>
              {moodHistory[moodHistory.length - 1].notes && (
                <Text style={[userStyles.label, { fontStyle: 'italic' }]}>
                  "{moodHistory[moodHistory.length - 1].notes}"
                </Text>
              )}
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Menu - Only shown on smaller screens */}
      {!isLargeScreen && (
        <View style={userStyles.bottomMenu}>
          <Pressable 
            style={[userStyles.menuItem, { backgroundColor: '#E8F5E9', borderLeftWidth: 4, borderLeftColor: '#4CAF50' }]}
          >
            <MaterialIcons name="person" size={20} color="#4CAF50" />
            <Text style={[userStyles.menuText, { fontWeight: '500' }]}>My Profile</Text>
          </Pressable>
          
          <Pressable 
            style={userStyles.menuItem}
            onPress={() => console.log("Reset password clicked")}
          >
            <MaterialIcons name="lock" size={20} color="#607D8B" />
            <Text style={userStyles.menuText}>Reset password</Text>
          </Pressable>
          
          <Pressable 
            style={userStyles.menuItem}
            onPress={() => setShowDeleteModal(true)}
          >
            <MaterialIcons name="delete" size={20} color="#E53935" />
            <Text style={userStyles.menuText}>Delete account</Text>
          </Pressable>
          
          <Pressable 
            style={userStyles.menuItem}
            onPress={() => setShowLogoutModal(true)}
          >
            <MaterialIcons name="logout" size={20} color="#FF9800" />
            <Text style={userStyles.menuText}>Log Out</Text>
          </Pressable>
        </View>
      )}

      {/* Delete Account Modal */}
      <Modal isVisible={showDeleteModal} onBackdropPress={() => setShowDeleteModal(false)}>
        <View style={userStyles.modalContent}>
          <MaterialIcons name="warning" size={48} color="#E53935" style={{ alignSelf: 'center' }} />
          <Text style={[userStyles.cardTitle, { textAlign: 'center', marginVertical: 16 }]}>
            Are you sure you want to delete your account?
          </Text>
          <Text style={[userStyles.label, { textAlign: 'center', marginBottom: 24 }]}>
            This action cannot be undone. All your data will be permanently removed.
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Pressable 
              style={[userStyles.button, { backgroundColor: '#6B7280', flex: 1, marginRight: 8 }]}
              onPress={() => setShowDeleteModal(false)}
            >
              <Text style={userStyles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable 
              style={[userStyles.button, { backgroundColor: '#E53935', flex: 1, marginLeft: 8 }]}
              onPress={handleDeleteAccount}
            >
              <Text style={userStyles.buttonText}>Yes, Delete</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Logout Modal */}
      <Modal isVisible={showLogoutModal} onBackdropPress={() => setShowLogoutModal(false)}>
        <View style={userStyles.modalContent}>
          <MaterialIcons name="logout" size={48} color="#FF9800" style={{ alignSelf: 'center' }} />
          <Text style={[userStyles.cardTitle, { textAlign: 'center', marginVertical: 16 }]}>
            Are you sure you want to log out?
          </Text>
          <Text style={[userStyles.label, { textAlign: 'center', marginBottom: 24 }]}>
            You'll need to sign in again to access your account.
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Pressable 
              style={[userStyles.button, { backgroundColor: '#6B7280', flex: 1, marginRight: 8 }]}
              onPress={() => setShowLogoutModal(false)}
            >
              <Text style={userStyles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable 
              style={[userStyles.button, { backgroundColor: '#FF9800', flex: 1, marginLeft: 8 }]}
              onPress={handleLogout}
            >
              <Text style={userStyles.buttonText}>Yes, Log Me Out</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default ProfileScreen;