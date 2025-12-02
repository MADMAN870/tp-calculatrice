import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Button } from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [op, setOp] = useState(null); // '+', '-', '*'
  const [result, setResult] = useState(null);

  const selectOp = (symbol) => {
    setOp(symbol);
  };

  const calculate = () => {
    const a = parseFloat(val1);
    const b = parseFloat(val2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResult('Erreur: valeurs invalides');
      return;
    }
    if (!op) {
      setResult('Erreur: choisissez une opération');
      return;
    }

    let r;
    switch (op) {
      case '+':
        r = a + b;
        break;
      case '-':
        r = a - b;
        break;
      case '*':
        r = a * b;
        break;
      default:
        r = 'Erreur';
    }
    setResult(String(r));
  };

  const clearAll = () => {
    setVal1('');
    setVal2('');
    setOp(null);
    setResult(null);
  };

  const OpButton = ({ symbol }) => (
    <Pressable
      onPress={() => selectOp(symbol)}
      style={[styles.opButton, op === symbol && styles.opButtonSelected]}
    >
      <Text style={[styles.opText, op === symbol && styles.opTextSelected]}>{symbol}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>tp-calculatrice</Text>

      <TextInput
        style={styles.input}
        value={val1}
        onChangeText={setVal1}
        placeholder="Valeur 1"
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        value={val2}
        onChangeText={setVal2}
        placeholder="Valeur 2"
        keyboardType="numeric"
      />

      <View style={styles.opsRow}>
        <OpButton symbol="+" />
        <OpButton symbol="-" />
        <OpButton symbol="*" />
      </View>

      <View style={styles.buttons}>
        <Button title="Calculer" onPress={calculate} />
      </View>

      {result !== null && (
        <Text style={styles.result}>Résultat: {result}</Text>
      )}

      <View style={styles.buttons}>
        <Button title="Clear" onPress={clearAll} color="#666" />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    maxWidth: 360,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  opsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 8,
  },
  opButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#f0f0f0',
  },
  opButtonSelected: {
    backgroundColor: '#007aff22',
    borderColor: '#007aff',
  },
  opText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  opTextSelected: {
    color: '#007aff',
  },
  buttons: {
    width: '100%',
    maxWidth: 360,
    marginTop: 4,
  },
  result: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: '600',
  },
});
