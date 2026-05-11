import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { useMusic } from '@/store/MusicContext';
import { EQ_BANDS, EQ_PRESETS } from '@/store/musicStore';

export default function EqualizerTab() {
  const { eqValues, setEqValues, eqPreset, setEqPreset } = useMusic();

  const handlePreset = (name: string) => {
    setEqPreset(name);
    setEqValues(EQ_PRESETS[name]);
  };

  const handleSliderChange = (index: number, value: number) => {
    const newValues = [...eqValues];
    newValues[index] = value;
    setEqValues(newValues);
    setEqPreset('Custom');
  };

  const handleBandPress = (index: number, evt: any) => {
    if (Platform.OS === 'web') {
      const rect = evt.currentTarget.getBoundingClientRect();
      const y = evt.nativeEvent.pageY - rect.top;
      const ratio = 1 - y / rect.height;
      const value = Math.round((ratio * 24 - 12) * 10) / 10;
      handleSliderChange(index, Math.max(-12, Math.min(12, value)));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.presetsRow}>
        {Object.keys(EQ_PRESETS).map(preset => (
          <TouchableOpacity
            key={preset}
            style={[styles.presetBtn, eqPreset === preset && styles.presetBtnActive]}
            onPress={() => handlePreset(preset)}
          >
            <Text style={[styles.presetText, eqPreset === preset && styles.presetTextActive]}>
              {preset}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.eqContainer}>
        <View style={styles.dbScale}>
          <Text style={styles.dbLabel}>+12</Text>
          <Text style={styles.dbLabel}>+6</Text>
          <Text style={styles.dbLabel}>0</Text>
          <Text style={styles.dbLabel}>-6</Text>
          <Text style={styles.dbLabel}>-12</Text>
        </View>

        <View style={styles.bands}>
          {EQ_BANDS.map((band, idx) => {
            const fillPercent = ((eqValues[idx] + 12) / 24) * 100;
            return (
              <View key={idx} style={styles.bandColumn}>
                <TouchableOpacity
                  style={styles.sliderTrack}
                  onPress={(evt) => handleBandPress(idx, evt)}
                  activeOpacity={0.8}
                >
                  <View style={styles.sliderBg}>
                    <View style={styles.centerLine} />
                    <View style={[styles.sliderFill, { height: `${fillPercent}%` }]} />
                    <View style={[styles.sliderThumb, { bottom: `${fillPercent}%` }]} />
                  </View>
                </TouchableOpacity>
                <Text style={styles.bandFreq}>{band.freq}</Text>
                <Text style={styles.bandLabel}>{band.label}</Text>
                <Text style={styles.bandValue}>{eqValues[idx] > 0 ? '+' : ''}{eqValues[idx].toFixed(0)}dB</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  presetsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  presetBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#2a2a2a',
  },
  presetBtnActive: {
    backgroundColor: '#FF6B00',
    borderColor: '#FF6B00',
  },
  presetText: {
    color: '#888',
    fontSize: 12,
    fontWeight: '600',
  },
  presetTextActive: {
    color: '#0a0a0a',
  },
  eqContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  dbScale: {
    width: 30,
    justifyContent: 'space-between',
    paddingBottom: 60,
  },
  dbLabel: {
    color: '#555',
    fontSize: 10,
    textAlign: 'right',
  },
  bands: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  bandColumn: {
    alignItems: 'center',
    flex: 1,
  },
  sliderTrack: {
    flex: 1,
    width: 36,
    justifyContent: 'flex-end',
    marginBottom: 8,
    maxHeight: 220,
  },
  sliderBg: {
    flex: 1,
    width: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    alignSelf: 'center',
    position: 'relative',
    overflow: 'visible',
  },
  centerLine: {
    position: 'absolute',
    top: '50%',
    left: -8,
    right: -8,
    height: 1,
    backgroundColor: '#444',
  },
  sliderFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FF6B00',
    borderRadius: 2,
  },
  sliderThumb: {
    position: 'absolute',
    left: -6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFD600',
    marginBottom: -8,
  },
  bandFreq: {
    color: '#aaa',
    fontSize: 9,
    marginTop: 4,
  },
  bandLabel: {
    color: '#666',
    fontSize: 8,
  },
  bandValue: {
    color: '#FF6B00',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
});
