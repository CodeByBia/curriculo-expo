import React, { useContext } from 'react';
import { Text, StyleSheet, ScrollView } from 'react-native';
import { ThemeContext } from './_layout';
import Card from '../src/components/Card';
import { academic } from '../src/data/portfolio';

export default function Academico() {
  const { dark } = useContext(ThemeContext);

  return (
    <ScrollView style={[styles.container, dark ? styles.dark : styles.light]} contentContainerStyle={styles.contentContainer}>
      {academic.map((item, i) => (
        <Card key={i} dark={dark}>
          <Text style={[styles.title, dark && styles.titleDark]}>{item.degree}</Text>
          <Text style={[styles.subtitle, dark && styles.subtitleDark]}>{item.institution} • {item.year}</Text>
          <Text style={[styles.paragraph, dark && styles.paragraphDark]}>{item.details}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { padding: 16, paddingBottom: 32 },
  light: { backgroundColor: '#f7f7f7' },
  dark: { backgroundColor: '#111827' },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  titleDark: { color: '#fff' },
  subtitle: { color: '#666', marginBottom: 6, fontSize: 13 },
  subtitleDark: { color: '#ccc' },
  paragraph: { color: '#444', lineHeight: 20 },
  paragraphDark: { color: '#ddd' }
});
