import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import WeatherMetric from '../components/WeatherMetric';
import {
  getWeatherIcon,
  getCondition,
} from '../components/WeatherCard';

export default function DetailsScreen({ route }) {
  const { day, city } = route.params;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Header title={city} subtitle={day.date} />

      <View style={styles.weatherCard}>
        <Ionicons
          name={getWeatherIcon(day.code)}
          size={85}
          color="#2563EB"
        />

        <Text style={styles.temperature}>
          {Math.round(day.max)}°C
        </Text>

        <Text style={styles.condition}>
          {getCondition(day.code)}
        </Text>

        <Text style={styles.range}>
          High: {Math.round(day.max)}° 
          Low: {Math.round(day.min)}°
        </Text>
      </View>

      <WeatherMetric
        icon="water-outline"
        label="Average Humidity"
        value={`${day.humidity}%`}
      />

      <WeatherMetric
        icon="speedometer-outline"
        label="Maximum Wind Speed"
        value={`${day.wind} km/h`}
      />

      <WeatherMetric
        icon="rainy-outline"
        label="Chance of Rain"
        value={`${day.rain}%`}
      />

      <WeatherMetric
        icon="thermometer-outline"
        label="Maximum Feels Like"
        value={`${Math.round(day.feelsLike)}°C`}
      />

      <Text style={styles.footer}>
        Weather data provided by Open-Meteo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF4FF',
  },

  content: {
    padding: 20,
    paddingBottom: 30,
  },

  weatherCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginVertical: 15,
  },

  temperature: {
    fontSize: 45,
    fontWeight: 'bold',
    color: '#174574',
    marginTop: 10,
  },

  condition: {
    fontSize: 20,
    color: '#555',
    marginTop: 5,
  },

  range: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
  },

  footer: {
    textAlign: 'center',
    color: '#777',
    fontSize: 12,
    marginTop: 15,
  },
});