import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { X, Clock } from 'lucide-react-native';
import { useMusic } from '@/store/MusicContext';

const TIMER_OPTIONS = [
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
  { label: '45 min', value: 45 },
  { label: '60 min', value: 60 },
  { label: '90 min', value: 90 },
  { label: 'Desactiver', value: null },
];

interface Props {
  onClose: () => void;
}

export default function SleepTimerModal({ onClose }: Props) {
  const { sleepTimer, setSleepTimer } = useMusic();

  const handleSelect = (value: number | null) => {
    setSleepTimer(value);
    onClose();
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <View style={styles.header}>
          <Clock color="#FFD600" size={20} />
          <Text style={styles.title}>Minuteur de veille</Text>
          <TouchableOpacity onPress={onClose}>
            <X color="#888" size={20} />
          </TouchableOpacity>
        </View>
        {sleepTimer && (
          <Text style={styles.activeText}>Minuteur actif : {sleepTimer} min</Text>
        )}
        <View style={styles.options}>
          {TIMER_OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.label}
              style={[styles.optionBtn, sleepTimer === opt.value && styles.optionBtnActive]}
              onPress={() => handleSelect(opt.value)}
            >
              <Text style={[styles.optionText, sleepTimer === opt.value && styles.optionTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  modal: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 20,
    width: '80%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  title: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  activeText: {
    color: '#FF6B00',
    fontSize: 12,
    marginBottom: 12,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#222',
    borderWidth: 1,
    borderColor: '#333',
  },
  optionBtnActive: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  optionText: {
    color: '#ccc',
    fontSize: 13,
    fontWeight: '600',
  },
  optionTextActive: {
    color: '#0a0a0a',
  },
});
