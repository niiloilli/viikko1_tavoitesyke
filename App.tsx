import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState<string>("")
  const ageAsNumber: number = 
    !isNaN(Number(age)) === true ? Number(age) : 0
  const lower = (220-ageAsNumber) * 0.65
  const upper = (220-ageAsNumber) * 0.85
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text style={styles.label}>Enter your age:</Text>
      <TextInput
        style={styles.input}
        placeholder=''
        keyboardType='number-pad'
        value={age}
        onChangeText={setAge}/>
      <Text>Lower limit: {lower.toFixed(2)} bpm</Text>
      <Text>Upper limit: {upper.toFixed(2)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 8

  },
  heading: {
    fontSize: 24,
    fontWeight: 700,
    marginTop: 32,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    width: 120,
    height: 48,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 6,
    marginBottom: 18
  }
});
