import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function getCondition(code) {
  if (code === 0) return 'Clear Sky';
  if (code <= 2) return 'Partly Cloudy';
  if (code === 3) return 'Cloudy';
  if (code <= 48) return 'Foggy';
  if (code <= 67) return 'Rainy';
  if (code <= 77) return 'Snowy';
  if (code <= 82) return 'Rain Showers';
  if (code <= 86) return 'Snow Showers';
  return 'Thunderstorm';
}

export function getWeatherIcon(code) {
  if (code === 0) return 'sunny-outline';
  if (code <= 2) return 'partly-sunny-outline';
  if (code <= 48) return 'cloud-outline';
  if (code <= 67) return 'rainy-outline';
  if (code <= 77) return 'snow-outline';
  if (code <= 82) return 'rainy-outline';
  if (code <= 86) return 'snow-outline';
  return 'thunderstorm-outline';
}

export default function WeatherCard({ weather }) {
  const current = weather.current;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>
        {weather.city}, {weather.country}
      </Text>

      <Ionicons
        name={getWeatherIcon(current.weather_code)}
        size={90}
        color="#2563EB"
      />

      <Text style={styles.temperature}>
        {Math.round(current.temperature_2m)}°C
      </Text>

      <Text style={styles.condition}>
        {getCondition(current.weather_code)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginVertical: 15,
  },

  city: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#174574',
    marginBottom: 15,
    textAlign: 'center',
  },

  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#174574',
    marginTop: 10,
  },

  condition: {
    fontSize: 20,
    color: '#555',
    marginTop: 5,
  },
});