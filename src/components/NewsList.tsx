import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { NewsData } from '../utils/handle-api';
import NewsItem from './NewsItem';

type NewsListProps = {
  data: NewsData[];
};

export default function NewsList({ data }: NewsListProps) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <NewsItem item={item} />}
      contentContainerStyle={styles.listContent}
      ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma noticia encontrada.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 12
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: '#555'
  }
});
