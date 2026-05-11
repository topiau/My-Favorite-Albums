import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { Music, GripVertical, X } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { Track, formatTime } from '@/store/musicStore';

export default function QueueView() {
  const { playerState, play, reorderQueue } = useMusic();
  const { queue, currentIndex } = playerState;

  if (queue.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Music color="#444" size={48} />
        <Text style={styles.emptyText}>File d'attente vide</Text>
        <Text style={styles.emptySubtext}>Lancez une chanson pour commencer</Text>
      </View>
    );
  }

  const upNext = queue.slice(currentIndex + 1);
  const played = queue.slice(0, currentIndex);

  const renderItem = ({ item, index }: { item: Track; index: number }) => {
    const actualIndex = currentIndex + 1 + index;
    return (
      <View style={styles.trackItem}>
        <GripVertical color="#444" size={16} />
        {item.artwork ? (
          <Image source={{ uri: item.artwork }} style={styles.artwork} />
        ) : (
          <View style={[styles.artwork, styles.placeholderArt]}>
            <Music color="#555" size={14} />
          </View>
        )}
        <TouchableOpacity style={styles.trackInfo} onPress={() => play(item)}>
          <Text style={styles.trackTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.trackArtist} numberOfLines={1}>{item.artist}</Text>
        </TouchableOpacity>
        <Text style={styles.duration}>{formatTime(item.duration)}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {playerState.currentTrack && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>En cours de lecture</Text>
          <View style={styles.currentItem}>
            {playerState.currentTrack.artwork ? (
              <Image source={{ uri: playerState.currentTrack.artwork }} style={styles.currentArt} />
            ) : (
              <View style={[styles.currentArt, styles.placeholderArt]}>
                <Music color="#555" size={20} />
              </View>
            )}
            <View style={styles.currentInfo}>
              <Text style={styles.currentTitle}>{playerState.currentTrack.title}</Text>
              <Text style={styles.currentArtist}>{playerState.currentTrack.artist}</Text>
            </View>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>A suivre ({upNext.length})</Text>
      </View>

      <FlatList
        data={upNext}
        keyExtractor={(item, idx) => `${item.id}_${idx}`}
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
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
    marginTop: 12,
  },
  emptySubtext: {
    color: '#555',
    fontSize: 13,
    marginTop: 4,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  currentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1200',
    borderRadius: 10,
    padding: 10,
    marginBottom: 4,
  },
  currentArt: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  currentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  currentTitle: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: '600',
  },
  currentArtist: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 2,
  },
  list: {
    paddingBottom: 120,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    gap: 8,
  },
  artwork: {
    width: 36,
    height: 36,
    borderRadius: 4,
  },
  placeholderArt: {
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    color: '#ddd',
    fontSize: 13,
  },
  trackArtist: {
    color: '#777',
    fontSize: 11,
  },
  duration: {
    color: '#555',
    fontSize: 11,
  },
});
