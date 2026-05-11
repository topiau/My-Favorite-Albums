import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Play, Pause, SkipForward, Music } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';

export default function MiniPlayer() {
  const router = useRouter();
  const { playerState, togglePlay, next } = useMusic();
  const { currentTrack, isPlaying, progress, duration } = playerState;

  if (!currentTrack) return null;

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <View style={styles.wrapper}>
      <View style={[styles.progressLine, { width: `${progressPercent}%` }]} />
      <TouchableOpacity style={styles.container} onPress={() => router.push('/now-playing')} activeOpacity={0.8}>
        {currentTrack.artwork ? (
          <Image source={{ uri: currentTrack.artwork }} style={styles.artwork} />
        ) : (
          <View style={[styles.artwork, styles.placeholderArt]}>
            <Music color="#555" size={16} />
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>{currentTrack.title}</Text>
          <Text style={styles.artist} numberOfLines={1}>{currentTrack.artist}</Text>
        </View>
        <TouchableOpacity onPress={togglePlay} style={styles.btn}>
          {isPlaying ? <Pause color="#FFD600" size={20} fill="#FFD600" /> : <Play color="#FFD600" size={20} fill="#FFD600" />}
        </TouchableOpacity>
        <TouchableOpacity onPress={next} style={styles.btn}>
          <SkipForward color="#fff" size={18} fill="#fff" />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    backgroundColor: '#161616',
    borderTopWidth: 1,
    borderTopColor: '#2a2a2a',
  },
  progressLine: {
    height: 2,
    backgroundColor: '#FF6B00',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  artwork: {
    width: 40,
    height: 40,
    borderRadius: 6,
  },
  placeholderArt: {
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  artist: {
    color: '#888',
    fontSize: 11,
  },
  btn: {
    padding: 8,
  },
});
