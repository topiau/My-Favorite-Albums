import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Disc } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { Track } from '@/store/musicStore';

interface AlbumGroup {
  name: string;
  artist: string;
  tracks: Track[];
  artwork?: string;
}

export default function AlbumsTab() {
  const { tracks, setQueue } = useMusic();

  const albums = useMemo(() => {
    const map = new Map<string, Track[]>();
    tracks.forEach(t => {
      const key = `${t.album}_${t.artist}`;
      const list = map.get(key) || [];
      list.push(t);
      map.set(key, list);
    });
    return Array.from(map.entries())
      .map(([, tracks]) => ({
        name: tracks[0].album,
        artist: tracks[0].artist,
        tracks,
        artwork: tracks[0].artwork,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [tracks]);

  const playAlbum = (album: AlbumGroup) => {
    setQueue(album.tracks, 0);
  };

  const renderItem = ({ item }: { item: AlbumGroup }) => (
    <TouchableOpacity style={styles.albumCard} onPress={() => playAlbum(item)}>
      {item.artwork ? (
        <Image source={{ uri: item.artwork }} style={styles.artwork} />
      ) : (
        <View style={[styles.artwork, styles.placeholderArt]}>
          <Disc color="#555" size={32} />
        </View>
      )}
      <Text style={styles.albumName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.albumArtist} numberOfLines={1}>{item.artist}</Text>
      <Text style={styles.trackCount}>{item.tracks.length} song{item.tracks.length > 1 ? 's' : ''}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={albums}
      keyExtractor={item => `${item.name}_${item.artist}`}
      renderItem={renderItem}
      numColumns={2}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 12,
    paddingBottom: 120,
    paddingTop: 8,
  },
  row: {
    justifyContent: 'space-between',
  },
  albumCard: {
    width: '47%',
    marginBottom: 16,
    backgroundColor: '#141414',
    borderRadius: 10,
    padding: 10,
  },
  artwork: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
    marginBottom: 8,
  },
  placeholderArt: {
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  albumName: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  albumArtist: {
    color: '#888',
    fontSize: 11,
    marginTop: 2,
  },
  trackCount: {
    color: '#666',
    fontSize: 10,
    marginTop: 2,
  },
});
