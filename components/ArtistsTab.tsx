import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { User, ChevronRight } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { Track } from '@/store/musicStore';

interface ArtistGroup {
  name: string;
  tracks: Track[];
  artwork?: string;
}

export default function ArtistsTab() {
  const { tracks, setQueue } = useMusic();
  const [expandedArtist, setExpandedArtist] = useState<string | null>(null);

  const artists = useMemo(() => {
    const map = new Map<string, Track[]>();
    tracks.forEach(t => {
      const list = map.get(t.artist) || [];
      list.push(t);
      map.set(t.artist, list);
    });
    return Array.from(map.entries())
      .map(([name, tracks]) => ({ name, tracks, artwork: tracks[0]?.artwork }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [tracks]);

  const playArtist = (artist: ArtistGroup) => {
    setQueue(artist.tracks, 0);
  };

  const renderItem = ({ item }: { item: ArtistGroup }) => (
    <View>
      <TouchableOpacity
        style={styles.artistItem}
        onPress={() => setExpandedArtist(expandedArtist === item.name ? null : item.name)}
        onLongPress={() => playArtist(item)}
      >
        {item.artwork ? (
          <Image source={{ uri: item.artwork }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholderAvatar]}>
            <User color="#555" size={20} />
          </View>
        )}
        <View style={styles.artistInfo}>
          <Text style={styles.artistName}>{item.name}</Text>
          <Text style={styles.trackCount}>{item.tracks.length} song{item.tracks.length > 1 ? 's' : ''}</Text>
        </View>
        <ChevronRight color="#555" size={18} />
      </TouchableOpacity>
      {expandedArtist === item.name && (
        <View style={styles.expandedTracks}>
          {item.tracks.map((track, idx) => (
            <TouchableOpacity key={track.id} style={styles.subTrack} onPress={() => setQueue(item.tracks, idx)}>
              <Text style={styles.subTrackTitle}>{track.title}</Text>
              <Text style={styles.subTrackAlbum}>{track.album}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <FlatList
      data={artists}
      keyExtractor={item => item.name}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  artistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  placeholderAvatar: {
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  artistInfo: {
    flex: 1,
    marginLeft: 12,
  },
  artistName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  trackCount: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  expandedTracks: {
    paddingLeft: 60,
    paddingBottom: 8,
  },
  subTrack: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#111',
  },
  subTrackTitle: {
    color: '#ccc',
    fontSize: 13,
  },
  subTrackAlbum: {
    color: '#666',
    fontSize: 11,
    marginTop: 1,
  },
});
