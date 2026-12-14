import axios from 'axios';

export const getWeather = async (city) => {
  // Find city coordinates
  const locationResponse = await axios.get(
    'https://geocoding-api.open-meteo.com/v1/search',
    {
      params: {
        name: city.trim(),
        count: 1,
        language: 'en',
        format: 'json',
      },
    }
  );

  if (!locationResponse.data.results?.length) {
    throw new Error('City not found');
  }

  const location = locationResponse.data.results[0];

  // Get current weather and 7-day forecast
  const weatherResponse = await axios.get(
    'https://api.open-meteo.com/v1/forecast',
    {
      params: {
        latitude: location.latitude,
        longitude: location.longitude,
        current:
          'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
        daily:
          'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max,apparent_temperature_max,relative_humidity_2m_mean',
        timezone: 'auto',
        forecast_days: 7,
      },
    }
  );

  return {
    city: location.name,
    country: location.country,
    current: weatherResponse.data.current,
    daily: weatherResponse.data.daily,
  };
};