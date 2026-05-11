import React, { useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronDown, SkipBack, SkipForward, Play, Pause, Shuffle, Repeat, Repeat1, Music, Volume2 } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { formatTime } from '@/store/musicStore';

export default function NowPlayingScreen() {
  const router = useRouter();
  const { playerState, togglePlay, next, prev, seek, setVolume, toggleShuffle, toggleRepeat, playCount } = useMusic();
  const { currentTrack, isPlaying, progress, duration, volume, shuffle, repeat } = playerState;

  const handleSeek = useCallback((evt: any) => {
    if (Platform.OS === 'web') {
      const rect = evt.currentTarget.getBoundingClientRect();
      const x = evt.nativeEvent.pageX - rect.left;
      const ratio = x / rect.width;
      seek(Math.max(0, Math.min(duration, ratio * duration)));
    }
  }, [duration, seek]);

  const handleVolume = useCallback((evt: any) => {
    if (Platform.OS === 'web') {
      const rect = evt.currentTarget.getBoundingClientRect();
      const x = evt.nativeEvent.pageX - rect.left;
      const ratio = x / rect.width;
      setVolume(Math.max(0, Math.min(1, ratio)));
    }
  }, [setVolume]);

  if (!currentTrack) {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <ChevronDown color="#fff" size={28} />
        </TouchableOpacity>
        <View style={styles.emptyState}>
          <Music color="#444" size={64} />
          <Text style={styles.emptyText}>Aucune piste en lecture</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
        <ChevronDown color="#fff" size={28} />
      </TouchableOpacity>

      <View style={styles.artworkContainer}>
        {currentTrack.artwork ? (
          <Image source={{ uri: currentTrack.artwork }} style={styles.artwork} />
        ) : (
          <View style={[styles.artwork, styles.placeholderArt]}>
            <Music color="#444" size={80} />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{currentTrack.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>{currentTrack.artist}</Text>
        <Text style={styles.album} numberOfLines={1}>{currentTrack.album}</Text>
        <Text style={styles.counter}>Ecoutes : {playCount}</Text>
      </View>

      <View style={styles.progressSection}>
        <TouchableOpacity style={styles.progressBar} onPress={handleSeek} activeOpacity={0.8}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${duration > 0 ? (progress / duration) * 100 : 0}%` }]} />
            <View style={[styles.progressThumb, { left: `${duration > 0 ? (progress / duration) * 100 : 0}%` }]} />
          </View>
        </TouchableOpacity>
        <View style={styles.timeRow}>
          <Text style={styles.time}>{formatTime(progress)}</Text>
          <Text style={styles.time}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={toggleShuffle} style={styles.controlBtn}>
          <Shuffle color={shuffle ? '#FF3B30' : '#888'} size={22} />
        </TouchableOpacity>
        <TouchableOpacity onPress={prev} style={styles.controlBtn}>
          <SkipBack color="#fff" size={28} fill="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={togglePlay} style={styles.playBtn}>
          {isPlaying ? (
            <Pause color="#0a0a0a" size={32} fill="#0a0a0a" />
          ) : (
            <Play color="#0a0a0a" size={32} fill="#0a0a0a" />
          )}
        </TouchableOpacity>
        <TouchableOpacity onPress={next} style={styles.controlBtn}>
          <SkipForward color="#fff" size={28} fill="#fff" />
        </TouchableOpacity>
        <TouchableOpacity onPress={toggleRepeat} style={styles.controlBtn}>
          {repeat === 'one' ? (
            <Repeat1 color="#FF3B30" size={22} />
          ) : (
            <Repeat color={repeat === 'all' ? '#FF3B30' : '#888'} size={22} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.volumeSection}>
        <Volume2 color="#888" size={16} />
        <TouchableOpacity style={styles.volumeBar} onPress={handleVolume} activeOpacity={0.8}>
          <View style={styles.volumeTrack}>
            <View style={[styles.volumeFill, { width: `${volume * 100}%` }]} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    paddingTop: Platform.OS === 'web' ? 20 : 50,
    paddingHorizontal: 24,
  },
  closeBtn: {
    alignSelf: 'center',
    padding: 8,
    marginBottom: 10,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
    marginTop: 12,
  },
  artworkContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  artwork: {
    width: 280,
    height: 280,
    borderRadius: 16,
    shadowColor: '#FF6B00',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  placeholderArt: {
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  artist: {
    color: '#FFD600',
    fontSize: 16,
    marginTop: 4,
  },
  album: {
    color: '#888',
    fontSize: 13,
    marginTop: 2,
  },
  counter: {
    color: '#FF6B00',
    fontSize: 12,
    marginTop: 6,
  },
  progressSection: {
    marginBottom: 24,
  },
  progressBar: {
    height: 24,
    justifyContent: 'center',
  },
  progressTrack: {
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B00',
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -5,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFD600',
    marginLeft: -7,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  time: {
    color: '#888',
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    gap: 20,
  },
  controlBtn: {
    padding: 10,
  },
  playBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFD600',
    justifyContent: 'center',
    alignItems: 'center',
  },
  volumeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  volumeBar: {
    flex: 1,
    height: 24,
    justifyContent: 'center',
  },
  volumeTrack: {
    height: 3,
    backgroundColor: '#333',
    borderRadius: 2,
  },
  volumeFill: {
    height: '100%',
    backgroundColor: '#FFD600',
    borderRadius: 2,
  },
});
