import React, { useContext } from 'react';
import { ScrollView, Text, Linking, TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemeContext } from './_layout';
import Card from '../src/components/Card';
import { projects } from '../src/data/portfolio';

export default function Projetos() {
  const { dark } = useContext(ThemeContext);

  return (
    <ScrollView style={[styles.container, dark ? styles.dark : styles.light]} contentContainerStyle={styles.content}>
      {projects.map((p, i) => (
        <Card key={i} dark={dark}>
          <Text style={[styles.name, dark && styles.white]}>{p.name}</Text>
          <Text style={[styles.stack, dark && styles.muted]}>{p.stack}</Text>
          <Text style={[styles.desc, dark && styles.muted]}>{p.description}</Text>

          {p.link ? (
            <View style={styles.row}>
              <TouchableOpacity style={styles.openBtn} onPress={() => Linking.openURL(p.link)}>
                <Text style={styles.openText}>Abrir no GitHub</Text>
              </TouchableOpacity>
            </View>
          ) : null}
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

  name: { fontSize: 16, fontWeight: '700', color: '#111' },
  white: { color: '#fff' },
  stack: { color: '#9ca3af', marginTop: 6 },
  desc: { color: '#d1d5db', marginTop: 8 },

  openBtn: { marginTop: 12, backgroundColor: '#2563eb', padding: 10, borderRadius: 8, alignItems: 'center' },
  openText: { color: '#fff', fontWeight: '700' },

  row: { flexDirection: 'row', justifyContent: 'flex-end' },
  muted: { color: '#9ca3af' }
});
