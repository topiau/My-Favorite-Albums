import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Play, Pause, Music, Clock, ChevronDown, ChevronUp } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { formatTime } from '@/store/musicStore';
import SongsTab from '@/components/SongsTab';
import ArtistsTab from '@/components/ArtistsTab';
import AlbumsTab from '@/components/AlbumsTab';
import EqualizerTab from '@/components/EqualizerTab';
import QueueView from '@/components/QueueView';
import SleepTimerModal from '@/components/SleepTimerModal';
import DragDropZone from '@/components/DragDropZone';
import SearchPanel from '@/components/SearchPanel';

const TABS = ['Chansons', 'Artistes', 'Albums', 'Egaliseur', 'File'];

export default function HomeScreen() {
  const router = useRouter();
  const { playerState, togglePlay, playCount, tracks, setQueue, sleepTimer } = useMusic();
  const [activeTab, setActiveTab] = useState(0);
  const [showSleepTimer, setShowSleepTimer] = useState(false);
  const [showHiddenMenu, setShowHiddenMenu] = useState(false);

  const handlePlayAll = useCallback(() => {
    if (tracks.length > 0) {
      setQueue(tracks, 0);
    }
  }, [tracks, setQueue]);

  const openNowPlaying = () => {
    if (playerState.currentTrack) {
      router.push('/now-playing');
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case 0: return <SongsTab />;
      case 1: return <ArtistsTab />;
      case 2: return <AlbumsTab />;
      case 3: return <EqualizerTab />;
      case 4: return <QueueView />;
      default: return <SongsTab />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Image source={require('@/assets/images/image.png')} style={styles.logo} />
          <Text style={styles.appTitle}>My Favorite Albums</Text>
          <TouchableOpacity onPress={() => setShowSleepTimer(true)} style={styles.timerBtn}>
            <Clock color={sleepTimer ? '#FF3B30' : '#888'} size={20} />
          </TouchableOpacity>
        </View>

        {playerState.currentTrack && (
          <TouchableOpacity style={styles.nowPlayingBanner} onPress={openNowPlaying}>
            {playerState.currentTrack.artwork ? (
              <Image source={{ uri: playerState.currentTrack.artwork }} style={styles.bannerArt} />
            ) : (
              <View style={[styles.bannerArt, styles.placeholderArt]}>
                <Music color="#555" size={20} />
              </View>
            )}
            <View style={styles.bannerInfo}>
              <Text style={styles.bannerTitle} numberOfLines={1}>
                {playerState.currentTrack.title}
              </Text>
              <Text style={styles.bannerArtist} numberOfLines={1}>
                {playerState.currentTrack.artist}
              </Text>
              <Text style={styles.bannerCounter}>
                Ecoute {playCount}x | {formatTime(playerState.progress)} / {formatTime(playerState.duration)}
              </Text>
            </View>
            <TouchableOpacity onPress={togglePlay} style={styles.bannerPlay}>
              {playerState.isPlaying ? (
                <Pause color="#FFD600" size={24} fill="#FFD600" />
              ) : (
                <Play color="#FFD600" size={24} fill="#FFD600" />
              )}
            </TouchableOpacity>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.hiddenMenuToggle}
          onPress={() => setShowHiddenMenu(!showHiddenMenu)}
        >
          {showHiddenMenu ? (
            <ChevronUp color="#888" size={16} />
          ) : (
            <ChevronDown color="#888" size={16} />
          )}
          <Text style={styles.hiddenMenuText}>
            {showHiddenMenu ? 'Masquer les outils' : 'Importer / Rechercher'}
          </Text>
        </TouchableOpacity>

        {showHiddenMenu && (
          <View style={styles.hiddenPanel}>
            <SearchPanel />
            <DragDropZone />
          </View>
        )}
      </View>

      <View style={styles.tabBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabBarContent}>
          {TABS.map((tab, idx) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabItem, activeTab === idx && styles.tabItemActive]}
              onPress={() => setActiveTab(idx)}
            >
              <Text style={[styles.tabText, activeTab === idx && styles.tabTextActive]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        {renderTab()}
      </View>

      {!playerState.currentTrack && tracks.length > 0 && (
        <TouchableOpacity style={styles.playAllBtn} onPress={handlePlayAll}>
          <Play color="#0a0a0a" size={18} fill="#0a0a0a" />
          <Text style={styles.playAllText}>Tout lire</Text>
        </TouchableOpacity>
      )}

      {showSleepTimer && <SleepTimerModal onClose={() => setShowSleepTimer(false)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    paddingTop: Platform.OS === 'web' ? 20 : 50,
  },
  header: {
    paddingHorizontal: 16,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  appTitle: {
    flex: 1,
    color: '#FFD600',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 10,
  },
  timerBtn: {
    padding: 8,
  },
  nowPlayingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  bannerArt: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  placeholderArt: {
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  bannerArtist: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 2,
  },
  bannerCounter: {
    color: '#FF6B00',
    fontSize: 11,
    marginTop: 3,
  },
  bannerPlay: {
    padding: 10,
  },
  hiddenMenuToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  hiddenMenuText: {
    color: '#888',
    fontSize: 12,
    marginLeft: 4,
  },
  hiddenPanel: {
    backgroundColor: '#111',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#222',
  },
  tabBar: {
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  tabBarContent: {
    paddingHorizontal: 12,
  },
  tabItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 4,
  },
  tabItemActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#FF6B00',
  },
  tabText: {
    color: '#888',
    fontSize: 13,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#FFD600',
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  playAllBtn: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 24,
    elevation: 5,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  playAllText: {
    color: '#0a0a0a',
    fontWeight: '700',
    fontSize: 14,
    marginLeft: 6,
  },
});
