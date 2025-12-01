import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, Alert, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';

const API_BASE = 'http://10.0.2.2:5000'; // CHANGE THIS

type Recommendation = {
  title: string;
  url: string;
};

export default function RecommendationSystem() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{
    articles: Recommendation[];
    videos: Recommendation[];
    books: Recommendation[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const search = async () => {
    if (!query.trim()) return;
    
    try {
      setIsLoading(true);
      const response = await axios.get(`${API_BASE}/api/recommend`, {
        params: { query },
        timeout: 10000
      });
      setResults(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch recommendations');
    } finally {
      setIsLoading(false);
    }
  };

  const renderSection = (title: string, items: Recommendation[]) => (
    <View style={localStyles.section}>
      <Text style={localStyles.sectionTitle}>{title}</Text>
      {items.length === 0 ? (
        <Text style={localStyles.emptyText}>No {title.toLowerCase()} found</Text>
      ) : (
        <FlatList
          data={items}
          renderItem={({ item }) => (
            <TouchableOpacity style={localStyles.recommendationItem}>
              <Text style={localStyles.recommendationTitle}>{item.title}</Text>
              <Text style={localStyles.recommendationUrl}>{item.url}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item, index) => index.toString()}
          scrollEnabled={false}
        />
      )}
    </View>
  );

  return (
    <View style={localStyles.container}>
      <View style={localStyles.searchContainer}>
        <TextInput
          style={localStyles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search mental health resources..."
          placeholderTextColor={colors.gray}
          editable={!isLoading}
        />
        <TouchableOpacity
          style={[
            localStyles.searchButton,
            { backgroundColor: query.trim() ? colors.primary : colors.lightGray }
          ]}
          onPress={search}
          disabled={!query.trim() || isLoading}
        >
          <Text style={localStyles.searchButtonText}>
            {isLoading ? 'Searching...' : 'Search'}
          </Text>
        </TouchableOpacity>
      </View>

      {results ? (
        <ScrollView style={localStyles.resultsContainer}>
          {renderSection('Articles', results.articles || [])}
          {renderSection('Videos', results.videos || [])}
          {renderSection('Books', results.books || [])}
        </ScrollView>
      ) : (
        <View style={localStyles.emptyState}>
          <Text style={localStyles.emptyStateText}>
            Enter a search term to find mental health resources
          </Text>
        </View>
      )}
    </View>
  );
}

const localStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginRight: 12,
    backgroundColor: colors.white,
    fontSize: 16,
  },
  searchButton: {
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
  },
  searchButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
  resultsContainer: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 12,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  recommendationItem: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.dark,
    marginBottom: 4,
  },
  recommendationUrl: {
    fontSize: 14,
    color: colors.gray,
    fontStyle: 'italic',
  },
  emptyText: {
    color: colors.gray,
    fontStyle: 'italic',
    paddingVertical: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyStateText: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
  },
});