import { useState, useEffect } from 'react';
import { getWeather } from '../services/weatherApi';

export default function useWeatherData() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchWeather = async (city) => {
    setError('');

    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);

    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch (err) {
      setError(
        err.message === 'City not found'
          ? 'City not found'
          : 'Unable to load weather. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchWeather('Toronto');
  }, []);

  return { weather, loading, error, searchWeather };
}