import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function Card({ children, dark }) {
  return (
    <View style={[styles.card, dark && styles.cardDark]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0f1724',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6
  },
  cardDark: {
    backgroundColor: '#0b1220'
  }
});
