import React, { createContext, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export const ThemeContext = createContext({ dark: false, setDark: () => {} });

export default function Layout() {
  const [dark, setDark] = useState(true);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <View style={[styles.container, dark ? styles.dark : styles.light]}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        
        <View style={styles.content}>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: dark ? '#0b1020' : '#f7f7f7' },
              headerTintColor: dark ? '#fff' : '#000',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, dark && styles.footerTextDark]}>
            Feito com React Native + Expo
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => setDark(!dark)}
          style={[styles.toggle, dark ? styles.toggleDark : styles.toggleLight]}
        >
          <Text style={styles.toggleText}>{dark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  light: { backgroundColor: '#f7f7f7' },
  dark: { backgroundColor: '#0b1020' },
  footer: {
    padding: 12,
    alignItems: 'center',
  },
  footerText: {
    color: '#666',
    fontSize: 12
  },
  footerTextDark: {
    color: '#9ca3af'
  },
  toggle: {
    position: 'absolute',
    right: 16,
    bottom: 60,
    width: 52,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  toggleDark: { backgroundColor: '#111827' },
  toggleLight: { backgroundColor: '#fff' },
  toggleText: { fontSize: 20 },
});