import AsyncStorage from '@react-native-async-storage/async-storage';
import { EmergencyEvent } from '../types';

const STORAGE_KEY = '@emergency_events';

// 2024 0165, josias peguero
export const getEvents = async (): Promise<EmergencyEvent[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading events from storage', e);
    return [];
  }
};

export const saveEvent = async (event: EmergencyEvent): Promise<void> => {
  try {
    const events = await getEvents();
    const newEvents = [event, ...events];
    const jsonValue = JSON.stringify(newEvents);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error('Error saving event to storage', e);
  }
};

export const clearEvents = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error('Error clearing events', e);
  }
};
