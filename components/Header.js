import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="partly-sunny-outline"
        size={40}
        color="#2563EB"
      />

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 15,
    marginTop: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#174574',
    marginTop: 8,
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
});