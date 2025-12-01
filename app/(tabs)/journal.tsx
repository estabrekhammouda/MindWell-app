import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  FlatList,
  Modal,
  Pressable,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons, Ionicons, FontAwesome } from '@expo/vector-icons';
import { colors } from '@constants/colors';
import { styles } from '@constants/styles';

const JournalScreen = () => {
  const navigation = useNavigation();
  const [entries, setEntries] = useState([
    {
      id: 1,
      title: 'Morning Reflection',
      content: 'Today was a productive day...',
      mood: '😊',
      date: 'March 15, 2025',
      cardColor: '#ffffff',
      textColor: '#000000',
      textStyle: 'normal'
    },
    {
      id: 2,
      title: 'Afternoon Thoughts',
      content: 'Had a challenging meeting today...',
      mood: '😐',
      date: 'March 14, 2025',
      cardColor: '#e8f5e9',
      textColor: '#2e7d32',
      textStyle: 'normal'
    },
    {
      id: 3,
      title: 'Evening Reflection',
      content: 'Spent quality time with family...',
      mood: '😄',
      date: 'March 13, 2025',
      cardColor: '#e3f2fd',
      textColor: '#0d47a1',
      textStyle: 'italic'
    },
  ]);

  const [newEntryTitle, setNewEntryTitle] = useState('');
  const [newEntryContent, setNewEntryContent] = useState('');
  const [newEntryMood, setNewEntryMood] = useState('😊');
  const [cardColor, setCardColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#000000');
  const [textStyle, setTextStyle] = useState('normal');
  const [expandedCard, setExpandedCard] = useState(null);
  const [journalMode, setJournalMode] = useState('normal');
  const [showModal, setShowModal] = useState(false);

  const colorOptions = [
    { name: 'White', value: '#ffffff' },
    { name: 'Mint', value: '#e8f5e9' },
    { name: 'Sky', value: '#e3f2fd' },
    { name: 'Lavender', value: '#f3e5f5' },
    { name: 'Blush', value: '#ffebee' },
    { name: 'Cream', value: '#fffde7' }
  ];

  const textColorOptions = [
    { name: 'Black', value: '#000000' },
    { name: 'Charcoal', value: '#333333' },
    { name: 'Forest', value: '#2e7d32' },
    { name: 'Navy', value: '#0d47a1' },
    { name: 'Plum', value: '#6a1b9a' },
    { name: 'Burgundy', value: '#c62828' }
  ];

  const textStyleOptions = [
    { name: 'Normal', value: 'normal' },
    { name: 'Bold', value: 'bold' },
    { name: 'Italic', value: 'italic' },
    { name: 'Bold Italic', value: 'bold italic' }
  ];

  const guidedPrompts = [
    "What are you grateful for today?",
    "What challenged you today and how did you handle it?",
    "Describe a moment that made you smile today",
    "What's something you learned about yourself recently?",
    "What are you looking forward to tomorrow?",
    "Write about a recent accomplishment you're proud of",
    "What's something you'd like to improve about your daily routine?"
  ];

  const handleSaveEntry = () => {
    if (!newEntryTitle || !newEntryContent) return;

    const newEntry = {
      id: entries.length + 1,
      title: newEntryTitle,
      content: newEntryContent,
      mood: newEntryMood,
      date: new Date().toLocaleDateString(),
      cardColor,
      textColor,
      textStyle
    };

    setEntries([...entries, newEntry]);
    resetForm();
    setShowModal(false);
  };

  const resetForm = () => {
    setNewEntryTitle('');
    setNewEntryContent('');
    setNewEntryMood('😊');
    setCardColor('#ffffff');
    setTextColor('#000000');
    setTextStyle('normal');
  };

  const handlePromptSelect = (prompt) => {
    setNewEntryTitle(prompt);
    setNewEntryContent(`I want to write about: ${prompt}\n\n`);
    setJournalMode('normal');
    setShowModal(true);
  };

  const renderJournalCard = ({ item }) => (
    <TouchableOpacity 
      style={[
        journalStyles.card, 
        { 
          backgroundColor: item.cardColor,
          borderColor: expandedCard === item.id ? colors.primary : colors.lightGray
        }
      ]}
      onPress={() => setExpandedCard(expandedCard === item.id ? null : item.id)}
    >
      <View style={journalStyles.cardContent}>
        <Text style={[
          journalStyles.cardTitle,
          { 
            color: item.textColor,
            fontWeight: item.textStyle.includes('bold') ? 'bold' : 'normal',
            fontStyle: item.textStyle.includes('italic') ? 'italic' : 'normal'
          }
        ]}>
          {item.title}
        </Text>
        <Text style={[
          journalStyles.cardText,
          { 
            color: item.textColor,
            fontWeight: item.textStyle.includes('bold') ? 'bold' : 'normal',
            fontStyle: item.textStyle.includes('italic') ? 'italic' : 'normal'
          }
        ]}>
          {expandedCard === item.id ? item.content : `${item.content.substring(0, 100)}...`}
        </Text>
        <View style={journalStyles.cardFooter}>
          <Text style={[journalStyles.cardDate, { color: item.textColor, opacity: 0.7 }]}>
            {item.date}
          </Text>
          <Text style={journalStyles.mood}>{item.mood}</Text>
        </View>
      </View>
      {expandedCard === item.id && (
        <View style={journalStyles.cardActions}>
          <TouchableOpacity onPress={() => console.log("Edit", item.id)}>
            <MaterialIcons name="edit" size={24} color={item.textColor} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => console.log("Delete", item.id)}>
            <MaterialIcons name="delete" size={24} color={item.textColor} />
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={journalStyles.header}>
        <Text style={journalStyles.headerTitle}>MindWell</Text>
        <View style={styles.row}>
          <TouchableOpacity style={{ marginRight: 20 }}>
            <Ionicons name="notifications-outline" size={24} color={colors.dark} />
          </TouchableOpacity>
          <Image 
            source={require('@assets/images/profile.png')}
            style={{ width: 40, height: 40, borderRadius: 20 }}
          />
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={{ flex: 1 }}>
        {/* Mode Toggle */}
        <View style={journalStyles.modeToggle}>
          <TouchableOpacity
            style={[
              journalStyles.modeButton,
              journalMode === 'guided' && journalStyles.activeMode
            ]}
            onPress={() => setJournalMode('guided')}
          >
            <Text style={journalMode === 'guided' ? journalStyles.activeModeText : journalStyles.modeText}>
              Guided Journal
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              journalStyles.modeButton,
              journalMode === 'normal' && journalStyles.activeMode
            ]}
            onPress={() => setJournalMode('normal')}
          >
            <Text style={journalMode === 'normal' ? journalStyles.activeModeText : journalStyles.modeText}>
              Normal Journal
            </Text>
          </TouchableOpacity>
        </View>

        {/* New Entry Button */}
        <TouchableOpacity
          style={journalStyles.newEntryButton}
          onPress={() => setShowModal(true)}
        >
          <Text style={journalStyles.newEntryButtonText}>+ New Entry</Text>
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={journalStyles.searchContainer}>
          <TextInput
            style={journalStyles.searchInput}
            placeholder="Search entries..."
            placeholderTextColor={colors.gray}
          />
          <FontAwesome name="search" size={16} color={colors.gray} style={journalStyles.searchIcon} />
        </View>

        {/* Guided Prompts */}
        {journalMode === 'guided' && (
          <View style={journalStyles.guidedContainer}>
            <Text style={journalStyles.sectionTitle}>Choose a Prompt</Text>
            <View style={journalStyles.promptsGrid}>
              {guidedPrompts.map((prompt, index) => (
                <TouchableOpacity
                  key={index}
                  style={journalStyles.promptCard}
                  onPress={() => handlePromptSelect(prompt)}
                >
                  <Text style={journalStyles.promptText}>{prompt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Recent Entries */}
        <Text style={journalStyles.sectionTitle}>Recent Entries</Text>
        <FlatList
          data={entries}
          renderItem={renderJournalCard}
          keyExtractor={item => item.id.toString()}
          scrollEnabled={false}
          contentContainerStyle={journalStyles.entriesList}
        />
      </ScrollView>

      {/* New Entry Modal */}
      <Modal
        visible={showModal}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={journalStyles.modalContainer}>
          <View style={journalStyles.modalHeader}>
            <Text style={journalStyles.modalTitle}>New Journal Entry</Text>
            <TouchableOpacity onPress={() => setShowModal(false)}>
              <Ionicons name="close" size={24} color={colors.dark} />
            </TouchableOpacity>
          </View>

          <ScrollView style={journalStyles.modalContent}>
            <TextInput
              style={journalStyles.input}
              placeholder="Entry Title"
              value={newEntryTitle}
              onChangeText={setNewEntryTitle}
              placeholderTextColor={colors.gray}
            />

            <TextInput
              style={[journalStyles.input, journalStyles.textArea]}
              multiline
              numberOfLines={5}
              placeholder="Write your thoughts..."
              value={newEntryContent}
              onChangeText={setNewEntryContent}
              placeholderTextColor={colors.gray}
            />

            {/* Personalization Options */}
            <Text style={journalStyles.optionTitle}>Card Color</Text>
            <View style={journalStyles.colorOptions}>
              {colorOptions.map(color => (
                <TouchableOpacity
                  key={color.value}
                  style={[
                    journalStyles.colorOption,
                    { backgroundColor: color.value },
                    cardColor === color.value && journalStyles.selectedOption
                  ]}
                  onPress={() => setCardColor(color.value)}
                />
              ))}
            </View>

            <Text style={journalStyles.optionTitle}>Text Color</Text>
            <View style={journalStyles.colorOptions}>
              {textColorOptions.map(color => (
                <TouchableOpacity
                  key={color.value}
                  style={[
                    journalStyles.colorOption,
                    { backgroundColor: color.value },
                    textColor === color.value && journalStyles.selectedOption
                  ]}
                  onPress={() => setTextColor(color.value)}
                />
              ))}
            </View>

            <Text style={journalStyles.optionTitle}>Text Style</Text>
            <View style={journalStyles.styleOptions}>
              {textStyleOptions.map(style => (
                <TouchableOpacity
                  key={style.value}
                  style={[
                    journalStyles.styleOption,
                    textStyle === style.value && journalStyles.selectedStyleOption
                  ]}
                  onPress={() => setTextStyle(style.value)}
                >
                  <Text style={[
                    { fontStyle: style.value.includes('italic') ? 'italic' : 'normal' },
                    { fontWeight: style.value.includes('bold') ? 'bold' : 'normal' }
                  ]}>
                    {style.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={journalStyles.moodContainer}>
              <Text style={journalStyles.optionTitle}>Mood:</Text>
              <View style={journalStyles.moodOptions}>
                {['😊', '😐', '😔'].map(mood => (
                  <Pressable
                    key={mood}
                    style={[
                      journalStyles.moodOption,
                      newEntryMood === mood && journalStyles.selectedMood
                    ]}
                    onPress={() => setNewEntryMood(mood)}
                  >
                    <Text style={journalStyles.moodText}>{mood}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={journalStyles.modalFooter}>
            <TouchableOpacity
              style={journalStyles.saveButton}
              onPress={handleSaveEntry}
            >
              <Text style={journalStyles.saveButtonText}>Save Entry</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const journalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
  },
  modeToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 16,
  },
  modeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeMode: {
    borderBottomColor: colors.primary,
  },
  modeText: {
    color: colors.gray,
  },
  activeModeText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  newEntryButton: {
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  newEntryButtonText: {
    color: colors.dark,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 40,
    color: colors.dark,
  },
  searchIcon: {
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 12,
    color: colors.dark,
  },
  guidedContainer: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  promptsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  promptCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    padding: 12,
    marginBottom: 12,
  },
  promptText: {
    color: colors.dark,
  },
  entriesList: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardDate: {
    fontSize: 12,
  },
  mood: {
    fontSize: 20,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    backgroundColor: colors.white,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.dark,
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    color: colors.dark,
  },
  textArea: {
    height: 150,
    textAlignVertical: 'top',
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: colors.dark,
  },
  colorOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  selectedOption: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  styleOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  styleOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.lightGray,
    marginRight: 8,
    marginBottom: 8,
  },
  selectedStyleOption: {
    backgroundColor: colors.primaryLight,
    borderColor: colors.primary,
  },
  moodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  moodOptions: {
    flexDirection: 'row',
    marginLeft: 16,
  },
  moodOption: {
    padding: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  selectedMood: {
    backgroundColor: colors.primaryLight,
  },
  moodText: {
    fontSize: 20,
  },
  modalFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    backgroundColor: colors.white,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default JournalScreen;