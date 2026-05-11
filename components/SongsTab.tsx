import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Music, Play } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { Track, formatTime } from '@/store/musicStore';

export default function SongsTab() {
  const { tracks, setQueue, playerState } = useMusic();

  const playTrack = (track: Track, index: number) => {
    setQueue(tracks, index);
  };

  const renderItem = ({ item, index }: { item: Track; index: number }) => {
    const isActive = playerState.currentTrack?.id === item.id;
    return (
      <TouchableOpacity
        style={[styles.trackItem, isActive && styles.trackItemActive]}
        onPress={() => playTrack(item, index)}
      >
        {item.artwork ? (
          <Image source={{ uri: item.artwork }} style={styles.artwork} />
        ) : (
          <View style={[styles.artwork, styles.placeholderArt]}>
            <Music color="#555" size={18} />
          </View>
        )}
        <View style={styles.trackInfo}>
          <Text style={[styles.trackTitle, isActive && styles.activeText]} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.trackArtist} numberOfLines={1}>{item.artist}</Text>
        </View>
        <Text style={styles.duration}>{formatTime(item.duration)}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={tracks}
      keyExtractor={item => item.id}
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
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  trackItemActive: {
    backgroundColor: '#1a1200',
    borderRadius: 8,
    paddingHorizontal: 8,
    marginHorizontal: -8,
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
  activeText: {
    color: '#FFD600',
  },
  trackArtist: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  duration: {
    color: '#666',
    fontSize: 12,
  },
});
