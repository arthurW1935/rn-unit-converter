import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function ConverterForm() {
  const [inputValue, setInputValue] = useState('');
  const [conversionType, setConversionType] = useState('metersToFeet');
  const [result, setResult] = useState('');

  // This effect runs whenever the text or the dropdown changes
  useEffect(() => {
    convertUnits();
  }, [inputValue, conversionType]);

  const convertUnits = () => {
    // 1. Validate: If input is empty or not a number, clear result
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult('');
      return;
    }

    // 2. Perform calculation based on type
    let converted = 0;
    let unit = '';

    switch (conversionType) {
      case 'metersToFeet':
        converted = value * 3.28084;
        unit = 'ft';
        break;
      case 'feetToMeters':
        converted = value / 3.28084;
        unit = 'm';
        break;
      case 'celsiusToFahrenheit':
        converted = (value * 9/5) + 32;
        unit = '°F';
        break;
      case 'fahrenheitToCelsius':
        converted = (value - 32) * 5/9;
        unit = '°C';
        break;
    }

    // 3. Update state (limit to 2 decimal places for cleanliness)
    setResult(`${converted.toFixed(2)} ${unit}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter Value:</Text>
      
      <TextInput
        style={styles.input}
        placeholder="e.g. 10"
        keyboardType="numeric"
        value={inputValue}
        onChangeText={(text) => setInputValue(text)}
      />

      <Text style={styles.label}>Select Conversion:</Text>
      
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={conversionType}
          onValueChange={(itemValue) => setConversionType(itemValue)}
        >
          <Picker.Item label="Meters → Feet" value="metersToFeet" />
          <Picker.Item label="Feet → Meters" value="feetToMeters" />
          <Picker.Item label="Celsius → Fahrenheit" value="celsiusToFahrenheit" />
          <Picker.Item label="Fahrenheit → Celsius" value="fahrenheitToCelsius" />
        </Picker>
      </View>

      <Text style={styles.resultLabel}>Result:</Text>
      <Text style={styles.resultText}>{result ? result : '---'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  resultLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  resultText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF', // Nice blue color
  },
});