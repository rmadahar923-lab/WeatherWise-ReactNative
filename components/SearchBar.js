import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SearchBar({ city, setCity, onSearch }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter city name"
        value={city}
        onChangeText={setCity}
        onSubmitEditing={onSearch}
        returnKeyType="search"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={onSearch}
      >
        <Ionicons name="search" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    marginVertical: 20,
    padding: 5,
    alignItems: 'center',
  },

  input: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 10,
  },
});