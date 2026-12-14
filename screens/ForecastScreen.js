import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

import Header from '../components/Header';
import ForecastItem from '../components/ForecastItem';

export default function ForecastScreen({ route, navigation }) {
  const { weather } = route.params;
  const daily = weather.daily;

  // Prepare daily weather data for FlatList
  const forecast = daily.time.map((date, index) => ({
    date: date,
    code: daily.weather_code[index],
    max: daily.temperature_2m_max[index],
    min: daily.temperature_2m_min[index],
    humidity: daily.relative_humidity_2m_mean[index],
    wind: daily.wind_speed_10m_max[index],
    rain: daily.precipitation_probability_max[index],
    feelsLike: daily.apparent_temperature_max[index],
  }));

  return (
    <View style={styles.container}>
      <Header
        title={weather.city}
        subtitle="7-Day Weather Forecast"
      />

      <FlatList
        data={forecast}
        keyExtractor={(item) => item.date}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ForecastItem
            day={item}
            onPress={() =>
              navigation.navigate('Details', {
                day: item,
                city: weather.city,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF4FF',
    padding: 20,
  },
});