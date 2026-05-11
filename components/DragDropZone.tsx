import React, { useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';
import { Upload, FolderOpen } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';
import { generateId, Track } from '@/store/musicStore';

export default function DragDropZone() {
  const { addTrack } = useMusic();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('audio/') && !file.name.endsWith('.mp3') && !file.name.endsWith('.m4a') && !file.name.endsWith('.wav')) return;

    const uri = URL.createObjectURL(file);
    const name = file.name.replace(/\.[^/.]+$/, '');

    const track: Track = {
      id: generateId(),
      title: name,
      artist: 'Artiste inconnu',
      album: 'Album inconnu',
      duration: 200,
      uri,
    };

    if (Platform.OS === 'web') {
      const audio = new Audio(uri);
      audio.addEventListener('loadedmetadata', () => {
        track.duration = Math.floor(audio.duration);
        addTrack(track);
      });
      audio.addEventListener('error', () => {
        addTrack(track);
      });
    } else {
      addTrack(track);
    }
  }, [addTrack]);

  const pickFiles = useCallback(() => {
    if (Platform.OS === 'web') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'audio/*,.mp3,.m4a,.wav,.ogg,.flac';
      input.multiple = true;
      input.onchange = (e: any) => {
        const files = e.target.files;
        if (files) {
          for (let i = 0; i < files.length; i++) {
            handleFile(files[i]);
          }
        }
      };
      input.click();
    }
  }, [handleFile]);

  if (Platform.OS !== 'web') {
    return (
      <View style={styles.container}>
        <TouchableOpacity style={styles.pickButton} onPress={pickFiles}>
          <FolderOpen color="#FFD600" size={20} />
          <Text style={styles.pickText}>Importer depuis le telephone</Text>
        </TouchableOpacity>
        <Text style={styles.subtext}>MP3, M4A, WAV supportes</Text>
      </View>
    );
  }

  return (
    <View>
      <View
        style={[styles.container, isDragging && styles.containerDragging]}
        // @ts-ignore
        onDragOver={(e: any) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e: any) => {
          e.preventDefault();
          setIsDragging(false);
          const files = e.dataTransfer?.files;
          if (files) {
            for (let i = 0; i < files.length; i++) {
              handleFile(files[i]);
            }
          }
        }}
      >
        <Upload color={isDragging ? '#FFD600' : '#555'} size={20} />
        <Text style={[styles.text, isDragging && styles.textActive]}>
          {isDragging ? 'Deposer ici' : 'Glisser-deposer des fichiers MP3 ici'}
        </Text>
      </View>
      <TouchableOpacity style={styles.pickButton} onPress={pickFiles}>
        <FolderOpen color="#FFD600" size={18} />
        <Text style={styles.pickText}>Parcourir les fichiers</Text>
      </TouchableOpacity>
      <Text style={styles.subtext}>Les fichiers sont sauvegardes en memoire</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#333',
    borderStyle: 'dashed',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  containerDragging: {
    borderColor: '#FFD600',
    backgroundColor: '#1a1200',
  },
  text: {
    color: '#888',
    fontSize: 12,
    marginTop: 6,
  },
  textActive: {
    color: '#FFD600',
  },
  pickButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginTop: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  pickText: {
    color: '#FFD600',
    fontSize: 13,
    fontWeight: '600',
  },
  subtext: {
    color: '#555',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
});
