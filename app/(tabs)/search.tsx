import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, Image, Platform } from 'react-native';
import { Search as SearchIcon, Music, Play } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { Track } from '@/store/musicStore';

export default function SearchScreen() {
  const { tracks, setQueue } = useMusic();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return tracks;
    const q = query.toLowerCase();
    return tracks.filter(
      t => t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    );
  }, [query, tracks]);

  const playTrack = (track: Track, index: number) => {
    setQueue(filtered, index);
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
      <Play color="#FF6B00" size={18} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Rechercher</Text>
      <View style={styles.searchBox}>
        <SearchIcon color="#888" size={18} />
        <TextInput
          style={styles.input}
          placeholder="Chansons, artistes, albums..."
          placeholderTextColor="#666"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
        />
      </View>
      <Text style={styles.resultCount}>{filtered.length} resultat{filtered.length !== 1 ? 's' : ''}</Text>
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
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
    marginBottom: 16,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    marginLeft: 10,
    ...(Platform.OS === 'web' ? { outlineStyle: 'none' } : {}),
  },
  resultCount: {
    color: '#888',
    fontSize: 12,
    marginTop: 12,
    marginBottom: 8,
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
});
