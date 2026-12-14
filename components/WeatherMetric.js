import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function WeatherMetric({ icon, label, value }) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={30} color="#2563EB" />

      <View style={styles.info}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  label: {
    fontSize: 15,
    color: '#666',
  },

  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#174574',
    marginTop: 5,
  },
});