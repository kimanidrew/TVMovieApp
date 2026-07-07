import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  TVFocusGuideView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {CatalogItem} from '../api/catalog';
import {colors} from '../theme/colors';

const {width} = Dimensions.get('window');
const HERO_HEIGHT = 520;

interface Props {
  item: CatalogItem | null;
  onPlay: () => void;
  onInfo: () => void;
  onFocusSection?: () => void;
}

export default function Hero({
  item,
  onPlay,
  onInfo,
  onFocusSection,
}: Props) {
  const [playVideo, setPlayVideo] = useState(false);
  const playButtonRef = useRef<any>(null);

  // Structural & Cinematic Opacities
  const infoOpacity = useRef(new Animated.Value(1)).current;
  const posterOpacity = useRef(new Animated.Value(1)).current;
  const videoOpacity = useRef(new Animated.Value(0)).current;

  // Fluid Focus Animation Drivers
  const playScale = useRef(new Animated.Value(1)).current;
  const infoScale = useRef(new Animated.Value(1)).current;
  
  // Under-Glow Pulsing & Shifting Driver
  const glowPulse = useRef(new Animated.Value(0)).current;

  // Infinite shifting pulse loop
  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 3000, // Speed of color transition and breath rhythm
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );
    
    pulseAnimation.start();
    return () => pulseAnimation.stop();
  }, [glowPulse]);

  useEffect(() => {
    if (!item) return;

    setPlayVideo(false);
    posterOpacity.setValue(1);
    videoOpacity.setValue(0);
    infoOpacity.setValue(1);

    const timer = setTimeout(() => {
      setPlayVideo(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [item]);

  const onVideoLoad = () => {
    Animated.parallel([
      Animated.timing(posterOpacity, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(videoOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(infoOpacity, {
        toValue: 0.6,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animateButtonFocus = (animatedValue: Animated.Value, isFocused: boolean) => {
    Animated.timing(animatedValue, {
      toValue: isFocused ? 1.08 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  // Setup fluid cross-fading opacities for the dual shifting gradients
  const glowAlphaStateOne = glowPulse.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.3, 0.7, 0.3], // Pulsates intensity while matching base alpha limits
  });

  const glowAlphaStateTwo = glowPulse.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.7, 0.2, 0.7], // Alternates inversely to swap active color focus
  });

  if (!item) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <Image
        source={{uri: item.thumbnail}}
        blurRadius={20}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />

      <LinearGradient
        colors={[
          'rgba(0,0,0,0.20)',
          'rgba(0,0,0,0.50)',
          'rgba(0,0,0,0.80)',
          '#000000',
        ]}
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.heroWrapper}>
        
        {/* ========================================================
            ALL-ROUND SHIFTING GLOW: COLOR GRADIENT WAVE 1
            ======================================================== */}
        <Animated.View style={[styles.allRoundGlow, { opacity: glowAlphaStateOne }]}>
          <LinearGradient
            colors={['#E50914', '#8A2387', '#E50914']} // Neon Red into Royal Violet loop
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.absoluteGlowFill}
          />
        </Animated.View>

        {/* ========================================================
            ALL-ROUND SHIFTING GLOW: COLOR GRADIENT WAVE 2
            ======================================================== */}
        <Animated.View style={[styles.allRoundGlow, { opacity: glowAlphaStateTwo }]}>
          <LinearGradient
            colors={['#00F260', '#0575E6', '#00F260']} // Aurora Green into Electric Blue loop
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.absoluteGlowFill}
          />
        </Animated.View>

        {/* ========================================================
            HERO SURFACE FLOATING CARD CONTAINER
            ======================================================== */}
        <View style={styles.floatingCard}>
          <Animated.Image
            source={{uri: item.thumbnail}}
            style={[styles.poster, {opacity: posterOpacity}]}
            resizeMode="cover"
          />

          {playVideo && item.videoUrl ? (
            <Animated.View style={[styles.videoContainer, {opacity: videoOpacity}]}>
              <Video
                source={{uri: item.hlsManifestUrl || item.videoUrl}}
                style={styles.video}
                resizeMode="cover"
                repeat
                muted
                paused={false}
                onLoad={onVideoLoad}
              />
            </Animated.View>
          ) : null}

          <LinearGradient
            colors={[
              'rgba(0,0,0,0.40)',
              'rgba(0,0,0,0.10)',
              'rgba(0,0,0,0.85)',
            ]}
            locations={[0, 0.3, 1]}
            style={StyleSheet.absoluteFillObject}
          />

          <Animated.View style={[styles.infoContainer, {opacity: infoOpacity}]}>
            <Text style={styles.badge}>NOW STREAMING</Text>

            <Text numberOfLines={1} style={styles.title}>
              {item.title}
            </Text>

            <View style={styles.metaRow}>
              <Text style={styles.meta}>⭐ 8.7</Text>
              <View style={styles.dot} />
              <Text style={styles.meta}>2026</Text>
              <View style={styles.dot} />
              <Text style={styles.meta}>4K UHD</Text>
              <View style={styles.dot} />
              <Text style={styles.meta}>HDR</Text>
              <View style={styles.dot} />
              <Text style={styles.meta}>Action</Text>
            </View>

            <Text numberOfLines={2} style={styles.description}>
              {item.description ??
                'Enjoy the latest blockbuster in stunning 4K with Dolby Atmos surround sound.'}
            </Text>

            <TVFocusGuideView 
              trapFocusLeft={false}
              trapFocusRight={false}
              trapFocusUp={false}
              trapFocusDown={false}
              style={styles.buttons}
            >
              <Pressable
                ref={playButtonRef}
                hasTVPreferredFocus={true}
                onPress={onPlay}
                onFocus={() => {
                  if (onFocusSection) onFocusSection();
                  animateButtonFocus(playScale, true);
                }}
                onBlur={() => animateButtonFocus(playScale, false)}
                style={({focused}) => [
                  styles.playButton,
                  focused && styles.playFocused,
                ]}>
                {({focused}) => (
                  <Animated.View 
                    style={[
                      styles.innerButtonContent, 
                      {transform: [{scale: playScale}]}
                    ]}>
                    <Icon
                      name="play"
                      size={26}
                      color={focused ? '#FFF' : '#000'}
                    />
                    <Text style={[styles.playText, focused && styles.textFocusedWhite]}>
                      Play
                    </Text>
                  </Animated.View>
                )}
              </Pressable>

              <Pressable
                onPress={onInfo}
                onFocus={() => {
                  if (onFocusSection) onFocusSection();
                  animateButtonFocus(infoScale, true);
                }}
                onBlur={() => animateButtonFocus(infoScale, false)}
                style={({focused}) => [
                  styles.infoButton,
                  focused && styles.infoFocused,
                ]}>
                {({focused}) => (
                  <Animated.View 
                    style={[
                      styles.innerButtonContent, 
                      {transform: [{scale: infoScale}]}
                    ]}>
                    <Icon
                      name="information-outline"
                      size={26}
                      color={focused ? '#000' : '#FFF'}
                    />
                    <Text style={[styles.infoText, focused && styles.textFocusedBlack]}>
                      More Info
                    </Text>
                  </Animated.View>
                )}
              </Pressable>
            </TVFocusGuideView>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: HERO_HEIGHT,
    backgroundColor: '#000',
    overflow: 'hidden',
  },
  heroWrapper: {
    width: width - 80,
    height: HERO_HEIGHT,
    paddingHorizontal: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  allRoundGlow: {
    position: 'absolute',
    width: '100%',
    height: 350,       
    bottom: 10,       // Synchronized identically with floatingCard dimension placement
    borderRadius: 30,
    padding: 15,      // Expansion parameter mapping bleed width of ambient aura
  },
  absoluteGlowFill: {
    flex: 1,
    borderRadius: 34,
  },
  floatingCard: {
    width: '100%',
    height: 350,       
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: '#111',
    position: 'absolute',
    bottom: 10,
    zIndex: 10,       // Higher stack sequence value wraps card safely ahead of glow layers
  },
  poster: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  videoContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    position: 'absolute',
    left: 50,
    right: 50,
    bottom: 45,
    zIndex: 15,
  },
  badge: {
    color: colors?.primary || '#E50914',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    color: '#FFF',
    fontSize: 40,
    fontWeight: '900',
    marginBottom: 10,
    letterSpacing: -0.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  meta: {
    color: '#BABABA',
    fontSize: 14,
    fontWeight: '600',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#666',
    marginHorizontal: 10,
  },
  description: {
    color: '#CCCCCC',
    fontSize: 15,
    lineHeight: 22,
    width: '60%',
    marginBottom: 24,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  innerButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 16,
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
  playFocused: {
    backgroundColor: colors?.primary || '#E50914',
    borderColor: '#FFF',
  },
  playText: {
    marginLeft: 8,
    color: '#000',
    fontWeight: '700',
    fontSize: 15,
  },
  infoButton: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2.5,
    borderColor: 'transparent',
  },
  infoFocused: {
    backgroundColor: '#FFF',
    borderColor: colors?.primary || '#E50914',
  },
  infoText: {
    marginLeft: 8,
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  textFocusedWhite: {
    color: '#FFF',
  },
  textFocusedBlack: {
    color: '#000',
  },
});