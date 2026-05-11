import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Platform } from 'react-native';
import { Search, Play } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';

export default function SearchPanel() {
  const { tracks, setQueue } = useMusic();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return tracks.filter(
      t => t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query, tracks]);

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <Search color="#888" size={14} />
        <TextInput
          style={styles.input}
          placeholder="Recherche rapide..."
          placeholderTextColor="#555"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
        />
      </View>
      {filtered.length > 0 && (
        <View style={styles.results}>
          {filtered.map((track, idx) => (
            <TouchableOpacity
              key={track.id}
              style={styles.resultItem}
              onPress={() => {
                const allFiltered = tracks.filter(t => {
                  const q = query.toLowerCase();
                  return t.title.toLowerCase().includes(q) ||
                    t.artist.toLowerCase().includes(q) ||
                    t.album.toLowerCase().includes(q);
                });
                const i = allFiltered.findIndex(t => t.id === track.id);
                setQueue(allFiltered, i >= 0 ? i : 0);
                setQuery('');
              }}
            >
              <Play color="#FF6B00" size={12} />
              <Text style={styles.resultTitle} numberOfLines={1}>{track.title}</Text>
              <Text style={styles.resultArtist} numberOfLines={1}>{track.artist}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0a0a0a',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 13,
    marginLeft: 8,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {}),
  },
  results: {
    marginTop: 6,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    gap: 8,
  },
  resultTitle: {
    color: '#ddd',
    fontSize: 12,
    flex: 1,
  },
  resultArtist: {
    color: '#777',
    fontSize: 11,
  },
});
