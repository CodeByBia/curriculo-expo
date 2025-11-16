import React, { createContext, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export const ThemeContext = createContext({ dark: false, setDark: () => {} });

export default function Layout() {
  const [dark, setDark] = useState(true); // começa em escuro

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <View style={[styles.container, dark ? styles.dark : styles.light]}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        {/* Conteúdo */}
        <Slot />
        {/* Footer simples */}
        <View style={[styles.footer, dark && styles.footerDark]}>
          <Text style={[styles.footerText, dark && styles.footerTextDark]}>
            Feito com o React Native + Expo
          </Text>
        </View>

        {/* Toggle flutuante */}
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
  container: { flex: 1 },
  light: { backgroundColor: '#f7f7f7' },
  dark: { backgroundColor: '#0b1020' },

  footer: {
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#222',
    backgroundColor: 'transparent'
  },
  footerDark: { borderTopColor: '#1f2937' },
  footerText: { color: '#666', fontSize: 12 },
  footerTextDark: { color: '#9ca3af' },

  toggle: {
    position: 'absolute',
    right: 16,
    bottom: 74,
    width: 52,
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6
  },
  toggleDark: { backgroundColor: '#111827' },
  toggleLight: { backgroundColor: '#fff' },
  toggleText: { fontSize: 20 }
});
