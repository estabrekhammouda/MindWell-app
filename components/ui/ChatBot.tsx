import React, { useState } from 'react';
import { View, TextInput, Text, ScrollView, Alert, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';

const API_BASE = 'http://10.0.2.2:5000'; // CHANGE THIS

export default function ChatBot() {
  const [messages, setMessages] = useState<{text: string, sender: 'user' | 'bot'}[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    try {
      setIsLoading(true);
      const userMessage = { text: input, sender: 'user' as const };
      setMessages(prev => [...prev, userMessage]);
      
      const response = await axios.post(`${API_BASE}/api/chat`, {
        message: input
      }, { timeout: 10000 });

      setMessages(prev => [...prev, {
        text: response.data.response,
        sender: 'bot' as const
      }]);
      setInput('');
    } catch (error) {
      Alert.alert('Error', 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.chatContainer}>
      <ScrollView 
        contentContainerStyle={localStyles.messagesContainer}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg, i) => (
          <View 
            key={i} 
            style={[
              localStyles.messageBubble,
              msg.sender === 'user' ? localStyles.userMessage : localStyles.botMessage
            ]}
          >
            <Text style={msg.sender === 'user' ? localStyles.userMessageText : localStyles.botMessageText}>
              {msg.text}
            </Text>
          </View>
        ))}
        {isLoading && (
          <View style={localStyles.typingIndicator}>
            <View style={localStyles.typingDot} />
            <View style={localStyles.typingDot} />
            <View style={localStyles.typingDot} />
          </View>
        )}
      </ScrollView>

      <View style={localStyles.inputContainer}>
        <TextInput
          style={localStyles.chatInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type your message..."
          placeholderTextColor={colors.gray}
          editable={!isLoading}
        />
        <TouchableOpacity 
          style={[
            localStyles.sendButton,
            { backgroundColor: input.trim() ? colors.primary : colors.lightGray }
          ]}
          onPress={sendMessage}
          disabled={!input.trim() || isLoading}
        >
          <Text style={localStyles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const localStyles = StyleSheet.create({
  messagesContainer: {
    padding: 16,
    paddingBottom: 80,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderBottomLeftRadius: 4,
  },
  userMessageText: {
    color: colors.white,
    fontSize: 16,
  },
  botMessageText: {
    color: colors.dark,
    fontSize: 16,
  },
  typingIndicator: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    padding: 12,
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 12,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginHorizontal: 2,
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    fontSize: 16,
    backgroundColor: colors.white,
  },
  sendButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
});