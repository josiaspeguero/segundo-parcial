import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

type EventDetailRouteProp = RouteProp<RootStackParamList, 'EventDetail'>;

interface Props {
  route: EventDetailRouteProp;
}

// 2024 0165, josias peguero
export default function EventDetailScreen({ route }: Props) {
  const { event } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {event.photoUri ? (
        <Image source={{ uri: event.photoUri }} style={styles.fullImage} />
      ) : (
        <View style={styles.placeholderImage}>
          <Text style={styles.placeholderText}>No Image Available</Text>
        </View>
      )}

      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{event.title}</Text>
        
        <View style={styles.dateContainer}>
          <Text style={styles.dateLabel}>Date: </Text>
          <Text style={styles.dateText}>
            {new Date(event.date).toLocaleDateString()} at {new Date(event.date).toLocaleTimeString()}
          </Text>
        </View>

        <Text style={styles.descriptionLabel}>Description:</Text>
        <Text style={styles.descriptionText}>{event.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  contentContainer: {
    paddingBottom: 40,
  },
  fullImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#666',
  },
  detailsContainer: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  dateContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
  },
  dateText: {
    fontSize: 16,
    color: '#555',
  },
  descriptionLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
});
