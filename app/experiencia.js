import React, { useContext } from 'react';
import { ScrollView, Text, StyleSheet, Image, View } from 'react-native';
import { ThemeContext } from './_layout';
import Card from '../src/components/Card';
import { experience, personal } from '../src/data/portfolio';

export default function Experiencia() {
  const { dark } = useContext(ThemeContext);

  return (
    <ScrollView style={[styles.container, dark ? styles.dark : styles.light]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: personal.photo }} style={styles.avatar} />
        <Text style={[styles.name, dark && styles.white]}>{personal.name}</Text>
        <Text style={[styles.title, dark && styles.muted]}>{personal.title}</Text>
      </View>

      {experience.map((e, i) => (
        <Card key={i} dark={dark}>
          <View style={styles.expRow}>
            <Image source={{ uri: e.image || 'https://placehold.co/120x120' }} style={styles.expImg} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[styles.role, dark && styles.white]}>{e.role}</Text>
              <Text style={[styles.company, dark && styles.muted]}>{e.company} • {e.period}</Text>
              <Text style={[styles.desc, dark && styles.muted]}>{e.description}</Text>
            </View>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  dark: { backgroundColor: '#0b1020' },
  light: { backgroundColor: '#f7f7f7' },
  content: { padding: 18, paddingBottom: 96 },

  header: { alignItems: 'center', marginBottom: 12 },
  avatar: { width: 120, height: 120, borderRadius: 14, backgroundColor: '#222' },
  name: { fontSize: 20, fontWeight: '700', marginTop: 10 },
  white: { color: '#fff' },
  title: { color: '#9ca3af' },

  expRow: { flexDirection: 'row', alignItems: 'center' },
  expImg: { width: 80, height: 80, borderRadius: 10 },
  role: { fontSize: 16, fontWeight: '700' },
  company: { color: '#93c5fd', marginTop: 4 },
  desc: { color: '#d1d5db', marginTop: 6 }
});
