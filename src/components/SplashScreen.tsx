import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';

const {width, height} = Dimensions.get('window');

interface Props {
  onFinish: () => void;
}

export default function SplashScreen({onFinish}: Props) {
  const [playAudio, setPlayAudio] = useState(false);

  // Animation values initialized for high-fidelity zoom transition
  const logoScale = useRef(new Animated.Value(1)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const flareIntensity = useRef(new Animated.Value(0)).current;
  const containerFade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Trigger audio file immediately on mount
    setPlayAudio(true);

    // Orchestrated Cinematic Timeline Sequence
    Animated.sequence([
      // Phase 1: Rapid logo reveal and ambient flare illumination
      Animated.parallel([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(flareIntensity, {
          toValue: 0.4, // Keep the soft radial gradient gentle
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      // Phase 2: Short hold to let the user absorb the visual branding
      Animated.delay(1200),
      // Phase 3: The signature forward zoom-out transition
      Animated.parallel([
        Animated.timing(logoScale, {
          toValue: 1.25, // Zooms forward into the screen naturally
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(containerFade, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    const timer = setTimeout(() => {
      onFinish();
    }, 3100);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <Animated.View style={[styles.mainCanvas, {opacity: containerFade}]}>
      {/* Invisible audio playback layer */}
      {playAudio && (
        <Video
          source={require('../assets/audio/ta-dum.mp3')} // Place your sound file here!
          paused={false}
          volume={1.0}
          muted={false}
          style={styles.hiddenAudio}
        />
      )}

      {/* Cinematic Ambient Backdrop Shadow Layers */}
      <View style={StyleSheet.absoluteFillObject}>
        <View style={styles.darkBase} />
        <LinearGradient
          colors={['#000000', 'rgba(12, 12, 12, 0.95)', '#000000']}
          style={StyleSheet.absoluteFillObject}
        />
      </View>

      {/* 
        The Anamorphic Ambient Glow Core
        Switched to a radial-like linear gradient layout container to bypass TS view limits cleanly.
      */}
      <Animated.View style={[styles.flareOverlay, {opacity: flareIntensity}]}>
        <LinearGradient
          colors={['transparent', 'rgba(229, 9, 20, 0.25)', 'transparent']}
          start={{x: 0, y: 0.5}}
          end={{x: 1, y: 0.5}}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>

      {/* Animated Brand Typography Layout Panel */}
      <Animated.View
        style={[
          styles.brandWrapper,
          {
            opacity: logoOpacity,
            transform: [{scale: logoScale}],
          },
        ]}>
        <Text style={styles.mainTitle}>
          MOVIEFLIX
        </Text>
        
        {/* Sleek, minimal typography line */}
        <View style={styles.separatorBar} />
        
        <Text style={styles.subText}>
          CINEMATIC STREAMING
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  mainCanvas: {
    width,
    height,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkBase: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#020202',
  },
  hiddenAudio: {
    position: 'absolute',
    width: 0,
    height: 0,
    opacity: 0,
  },
  flareOverlay: {
    position: 'absolute',
    width: width * 0.9,
    height: 250,
    top: height / 2 - 125,
    justifyContent: 'center',
  },
  brandWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },
  mainTitle: {
    color: '#E50914', // Core bold Netflix red standard tone
    fontSize: 88,
    fontWeight: '900', // Heavy weight for strong silhouette presence
    letterSpacing: 7,
    textShadowColor: 'rgba(0, 0, 0, 0.95)',
    textShadowOffset: {width: 0, height: 4},
    textShadowRadius: 15,
  },
  separatorBar: {
    width: 60,
    height: 4,
    backgroundColor: '#E50914',
    marginTop: 12,
    marginBottom: 16,
    borderRadius: 2,
  },
  subText: {
    color: '#E0E0E0',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 8,
    textTransform: 'uppercase',
    opacity: 0.8,
  },
});