import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ChatBot from '@components/ui/ChatBot';
import RecommendationSystem from '@components/ui/Rec';

const Explore = () => {
  const [activeTab, setActiveTab] = useState<'chatbot' | 'recommendations'>('chatbot');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'chatbot' && styles.activeTab]}
          onPress={() => setActiveTab('chatbot')}
        >
          <Text style={[styles.tabText, activeTab === 'chatbot' && styles.activeTabText]}>
            MindfulBot
          </Text>
          {activeTab === 'chatbot' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'recommendations' && styles.activeTab]}
          onPress={() => setActiveTab('recommendations')}
        >
          <Text style={[styles.tabText, activeTab === 'recommendations' && styles.activeTabText]}>
            Resources
          </Text>
          {activeTab === 'recommendations' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'chatbot' ? (
          <ChatBot />
        ) : (
          <RecommendationSystem />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0EB', // Matches ChatBot's bg-color
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#8B9D77', // Matches ChatBot's primary color
    textAlign: 'center',
    fontFamily: 'Poppins',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    position: 'relative',
  },
  activeTab: {
    // The indicator will handle the active state visually
  },
  tabText: {
    fontSize: 16,
    color: '#5a5a5a', // Matches text-muted from RecommendationSystem
    fontFamily: 'Poppins',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#8B9D77', // ChatBot primary color
    fontWeight: '600',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: '50%',
    backgroundColor: '#8B9D77', // ChatBot primary color
    borderRadius: 3,
  },
  content: {
    flex: 1,
    backgroundColor: '#F5F0EB', // Matches ChatBot's bg-color
  },
});

export default Explore;