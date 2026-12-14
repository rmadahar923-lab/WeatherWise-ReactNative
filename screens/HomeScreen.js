import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import useWeatherData from '../hooks/useWeatherData';

export default function HomeScreen({ navigation }) {
  const [city, setCity] = useState('Toronto');

  const { weather, loading, error, searchWeather } =
    useWeatherData();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Header
        title="WeatherWise"
        subtitle="Your daily weather companion"
      />

      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={() => {
          if (!loading) searchWeather(city);
        }}
      />

      {loading && (
        <ActivityIndicator size="large" color="#2563EB" />
      )}

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}

      {weather && !loading && !error && (
        <View>
          <WeatherCard weather={weather} />

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              navigation.navigate('Forecast', { weather })
            }
          >
            <Text style={styles.buttonText}>
              View 7-Day Forecast
            </Text>
          </TouchableOpacity>
        </View>
      )}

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

  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  error: {
    color: 'red',
    textAlign: 'center',
    marginVertical: 15,
    fontSize: 16,
  },

  footer: {
    textAlign: 'center',
    color: '#777',
    marginTop: 30,
    fontSize: 12,
  },
});