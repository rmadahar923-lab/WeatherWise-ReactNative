import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getWeatherIcon, getCondition } from './WeatherCard';

export default function ForecastItem({ day, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Ionicons
        name={getWeatherIcon(day.code)}
        size={35}
        color="#2563EB"
      />

      <View style={styles.info}>
        <Text style={styles.date}>{day.date}</Text>
        <Text style={styles.condition}>
          {getCondition(day.code)}
        </Text>
      </View>

      <Text style={styles.temperature}>
        {Math.round(day.max)}° / {Math.round(day.min)}°
      </Text>

      <Ionicons
        name="chevron-forward"
        size={22}
        color="#555"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 12,
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  date: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#174574',
  },

  condition: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },

  temperature: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
});