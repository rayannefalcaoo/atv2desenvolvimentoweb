import React from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NewsData } from '../utils/handle-api';

type NewsItemProps = {
  item: NewsData;
};

export default function NewsItem({ item }: NewsItemProps) {
  const openNews = async () => {
    const canOpen = await Linking.canOpenURL(item.link);
    if (canOpen) {
      await Linking.openURL(item.link);
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={openNews} activeOpacity={0.8}>
      {item.image ? <Image source={{ uri: item.image }} style={styles.image} /> : null}

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>{item.published}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    marginBottom: 12,
    borderRadius: 8,
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: 170
  },
  content: {
    padding: 12
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6
  },
  date: {
    fontSize: 13,
    color: '#555'
  }
});
