import React, { useContext } from 'react';
import { ScrollView, View, Text, Image, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { ThemeContext } from './_layout';
import Card from '../src/components/Card';
import { personal, tech, projects, academic, experience } from '../src/data/portfolio';
import { Link } from 'expo-router';

export default function Home() {
  const { dark } = useContext(ThemeContext);

  const onShare = async () => {
    const url = projects[0]?.link || personal.portfolioUrl;
    try {
      await Share.share({
        message: `Dá uma olhada no meu projeto — ${personal.name}\n${url}\nFeito com React Native + Expo.`,
      });
    } catch (e) {}
  };

  return (
    <ScrollView style={[styles.container, dark ? styles.dark : styles.light]} contentContainerStyle={styles.content}>

      {/* Topo */}
      <View style={styles.top}>
        <Image source={{ uri: personal.photo }} style={styles.avatar} />
        <Text style={[styles.name, dark && styles.white]}>{personal.name}</Text>
        <Text style={[styles.title, dark && styles.accent]}>{personal.title}</Text>
        <Text style={[styles.bio, dark && styles.muted]}>{personal.summary}</Text>
      </View>

      {/* Tecnologias */}
      <Card dark={dark}>
        <Text style={[styles.secTitle, dark && styles.white]}>Tecnologias usadas neste app</Text>
        <View style={styles.techWrap}>
          {tech.map((t, i) => (
            <View key={i} style={styles.tag}>
              <Text style={styles.tagText}>{t}</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Compartilhar */}
      <Card dark={dark}>
        <Text style={[styles.secTitle, dark && styles.white]}>Funcionalidade extra</Text>
        <Text style={[styles.par, dark && styles.muted]}>
          Compartilhar — envia a URL do projeto com uma mensagem curta.
        </Text>
      </Card>

      {/* Formação Acadêmica */}
      <Card dark={dark}>
        <Text style={[styles.secTitle, dark && styles.white]}>Formação</Text>

        {academic.map((item, i) => (
          <View key={i} style={{ marginBottom: 10 }}>
            <Text style={[styles.white, { fontWeight: '700' }]}>{item.degree}</Text>
            <Text style={[styles.muted]}>{item.institution}</Text>
            <Text style={[styles.muted]}>{item.year}</Text>
            <Text style={[styles.muted]}>{item.details}</Text>
          </View>
        ))}
      </Card>

      {/* Experiência */}
      <Card dark={dark}>
        <Text style={[styles.secTitle, dark && styles.white]}>Experiência</Text>

        {experience.map((item, i) => (
          <View key={i} style={{ marginBottom: 12 }}>
            <Text style={[styles.white, { fontWeight: '700' }]}>{item.role}</Text>
            <Text style={[styles.muted]}>{item.company} — {item.period}</Text>
            <Text style={[styles.muted]}>{item.description}</Text>
          </View>
        ))}
      </Card>

      {/* Ações */}
      <View style={styles.actions}>

        <Link href="/sobre" asChild>
          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnText}>Sobre</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/projetos" asChild>
          <TouchableOpacity style={styles.btnPrimary}>
            <Text style={styles.btnText}>Ver Projetos</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity style={styles.btnSecondary} onPress={onShare}>
          <Text style={styles.btnTextSecondary}>Compartilhar</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  dark: { backgroundColor: '#0b1020' },
  light: { backgroundColor: '#f7f7f7' },
  content: { padding: 18, paddingBottom: 96 },

  top: { alignItems: 'center', marginBottom: 18 },
  avatar: { width: 140, height: 140, borderRadius: 16, marginBottom: 12, backgroundColor: '#222' },
  name: { fontSize: 24, fontWeight: '800', color: '#111' },
  white: { color: '#fff' },
  title: { color: '#93c5fd', marginTop: 6 },
  accent: { color: '#93c5fd' },
  bio: { marginTop: 8, textAlign: 'center', color: '#6b7280', paddingHorizontal: 12 },
  muted: { color: '#9ca3af' },

  secTitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },

  techWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: '#111827', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8, marginRight: 8, marginBottom: 8 },
  tagText: { color: '#fff', fontSize: 13 },

  par: { color: '#d1d5db' },

  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  btnPrimary: { flex: 1, backgroundColor: '#2563eb', padding: 12, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  btnSecondary: { flex: 1, backgroundColor: '#111827', borderRadius: 10, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  btnTextSecondary: { color: '#fff', fontWeight: '700' }
});
