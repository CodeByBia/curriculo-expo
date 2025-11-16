import React, { useContext } from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { ThemeContext } from './_layout';
import Card from '../src/components/Card';
import { tech } from '../src/data/portfolio';

export default function Sobre() {
  const { dark } = useContext(ThemeContext);

  return (
    <ScrollView style={[styles.container, dark ? styles.dark : styles.light]} contentContainerStyle={styles.content}>
      <Card dark={dark}>
        <Text style={[styles.title, dark && styles.white]}>Sobre este App</Text>
        <Text style={[styles.par, dark && styles.muted]}>
          App de portfólio criado com React Native + Expo. Mostra bio, experiência e projetos com links para o GitHub.
        </Text>
      </Card>

      <Card dark={dark}>
        <Text style={[styles.title, dark && styles.white]}>Tecnologias</Text>
        {tech.map((t, i) => <Text key={i} style={[styles.item, dark && styles.muted]}>• {t}</Text>)}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  dark: { backgroundColor: '#0b1020' },
  light: { backgroundColor: '#f7f7f7' },
  content: { padding: 18, paddingBottom: 96 },

  title: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  par: { color: '#d1d5db', lineHeight: 20 },
  item: { color: '#d1d5db', marginVertical: 4 },

  white: { color: '#fff' },
  muted: { color: '#9ca3af' }
});
