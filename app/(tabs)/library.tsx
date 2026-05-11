import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Platform } from 'react-native';
import { Music, Play, Trash2 } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { Track } from '@/store/musicStore';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('');

export default function LibraryScreen() {
  const { tracks, setQueue, removeTrack } = useMusic();
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);

  const sorted = useMemo(() => {
    const s = [...tracks].sort((a, b) => a.title.localeCompare(b.title));
    if (selectedLetter) {
      if (selectedLetter === '#') {
        return s.filter(t => !/^[a-zA-Z]/.test(t.title));
      }
      return s.filter(t => t.title.toUpperCase().startsWith(selectedLetter));
    }
    return s;
  }, [tracks, selectedLetter]);

  const playTrack = (track: Track, index: number) => {
    setQueue(sorted, index);
  };

  const renderItem = ({ item, index }: { item: Track; index: number }) => (
    <TouchableOpacity style={styles.trackItem} onPress={() => playTrack(item, index)}>
      {item.artwork ? (
        <Image source={{ uri: item.artwork }} style={styles.artwork} />
      ) : (
        <View style={[styles.artwork, styles.placeholderArt]}>
          <Music color="#555" size={18} />
        </View>
      )}
      <View style={styles.trackInfo}>
        <Text style={styles.trackTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.trackArtist} numberOfLines={1}>{item.artist} - {item.album}</Text>
      </View>
      <TouchableOpacity onPress={() => removeTrack(item.id)} style={styles.deleteBtn}>
        <Trash2 color="#FF3B30" size={16} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Bibliotheque</Text>
      <Text style={styles.count}>{tracks.length} chanson{tracks.length > 1 ? 's' : ''}</Text>

      <View style={styles.mainContent}>
        <FlatList
          data={sorted}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          style={styles.trackList}
        />

        <View style={styles.alphabetBar}>
          <TouchableOpacity onPress={() => setSelectedLetter(null)}>
            <Text style={[styles.alphabetLetter, !selectedLetter && styles.alphabetActive]}>Tout</Text>
          </TouchableOpacity>
          {ALPHABET.map(letter => (
            <TouchableOpacity key={letter} onPress={() => setSelectedLetter(letter)}>
              <Text style={[styles.alphabetLetter, selectedLetter === letter && styles.alphabetActive]}>
                {letter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    paddingTop: Platform.OS === 'web' ? 20 : 50,
    paddingHorizontal: 16,
  },
  heading: {
    color: '#FFD600',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  count: {
    color: '#888',
    fontSize: 13,
    marginBottom: 12,
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  trackList: {
    flex: 1,
  },
  list: {
    paddingBottom: 100,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  artwork: {
    width: 44,
    height: 44,
    borderRadius: 6,
  },
  placeholderArt: {
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackInfo: {
    flex: 1,
    marginLeft: 12,
  },
  trackTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  trackArtist: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  deleteBtn: {
    padding: 8,
  },
  alphabetBar: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  alphabetLetter: {
    color: '#666',
    fontSize: 10,
    fontWeight: '600',
    paddingVertical: 1,
  },
  alphabetActive: {
    color: '#FFD600',
  },
});
