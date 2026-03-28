import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Button,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import NewsList from './src/components/NewsList';
import { fetchNewsService, NewsData } from './src/utils/handle-api';

export default function App() {
  const [newsList, setNewsList] = useState<NewsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchNewsService();
      setNewsList(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Erro ao obter noticias');
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredNews = newsList.filter((item) =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.topInfo}>
        <Text style={styles.totalText}>Total de noticias: {newsList.length}</Text>
      </View>

      <Image
        source={require('./assets/newspaper-banner.png')}
        style={styles.banner}
        resizeMode="contain"
      />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ultimas noticias</Text>
      </View>

      <View style={styles.actions}>
        <TextInput
          style={styles.input}
          placeholder="Buscar por titulo"
          value={searchText}
          onChangeText={setSearchText}
        />
        <Button title="Atualizar lista" onPress={loadNews} />
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#3366cc" />
          <Text style={styles.loadingText}>Carregando noticias...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Erro: {error}</Text>
        </View>
      ) : (
        <NewsList data={filteredNews} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0'
  },
  topInfo: {
    paddingTop: 12,
    paddingBottom: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },
  totalText: {
    fontSize: 14,
    fontWeight: '600'
  },
  banner: {
    width: '100%',
    height: 120
  },
  header: {
    backgroundColor: '#fff',
    padding: 12,
    alignItems: 'center'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold'
  },
  actions: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    backgroundColor: '#fff'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16
  },
  loadingText: {
    marginTop: 10,
    fontSize: 15
  },
  errorText: {
    color: '#b00020',
    fontSize: 15
  }
});
