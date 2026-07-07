import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Animated,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Video from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';
import type {CatalogItem} from '../api/catalog';
import {colors} from '../theme/colors';

const {width, height} = Dimensions.get('window');

interface Props {
  item: CatalogItem;
  onPlay: () => void;
  onClose: () => void;
}

export default function MovieDetails({item, onPlay, onClose}: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const source = item.videoUrl ? {uri: item.videoUrl} : null;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim}]}>
      {/* BACKGROUND VIDEO PREVIEW OR IMAGE */}
      <View style={styles.backgroundContainer}>
        {source ? (
          <Video
            source={source}
            style={styles.backgroundMedia}
            controls={false}
            resizeMode="cover"
            poster={item.thumbnail}
            posterResizeMode="cover"
            paused={false}
            muted={true}
            repeat={true}
            shutterColor="transparent"
          />
        ) : (
          <Image source={{uri: item.thumbnail}} style={styles.backgroundMedia} resizeMode="cover" />
        )}
        
        {/* CINEMATIC GRADIENT OVERLAYS */}
        <LinearGradient
          colors={['rgba(0,0,0,0.85)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.1)', 'transparent']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={styles.gradientLeft}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.95)', '#000000']}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          style={styles.gradientBottom}
        />
      </View>

      {/* OVERLAY CONTENT AREA */}
      <View style={styles.contentContainer}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.detailLabel}>Details</Text>
            <Text style={styles.subtitle}>Recommended for your next watch</Text>
          </View>

          <Pressable
            onPress={onClose}
            hasTVPreferredFocus={true}
            style={({focused}) => [
              styles.closeButton,
              focused && styles.closeButtonFocused,
            ]}>
            <Icon name="close" size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={styles.metadataRow}>
          <Text style={styles.matchText}>98% Match</Text>
          <Text style={styles.metadataText}>2026</Text>
          <View style={styles.metadataBadge}>
            <Text style={styles.metadataBadgeText}>TV-MA</Text>
          </View>
          <Text style={styles.metadataText}>2h 15m</Text>
          <View style={styles.resolutionBadge}>
            <Text style={styles.resolutionBadgeText}>4K Ultra HD</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={4}>
          {item.description || 'Watch the thrilling new experience, streaming now.'}
        </Text>

        <View style={styles.actionsRow}>
          <Pressable
            onPress={onPlay}
            style={({focused}) => [
              styles.actionButton,
              styles.playButton,
              focused && styles.buttonFocused,
            ]}
          >
            {({focused}) => (
              <>
                <Icon name="play" size={26} color="#000000" style={{marginRight: 6}} />
                <Text style={styles.playButtonText}>Play</Text>
              </>
            )}
          </Pressable>
          
          <Pressable
            style={({focused}) => [
              styles.actionButton,
              styles.secondaryButton,
              focused && styles.buttonFocused,
            ]}
          >
            {({focused}) => (
              <>
                <Icon name="plus" size={24} color={focused ? '#000000' : '#FFFFFF'} style={{marginRight: 6}} />
                <Text style={[styles.secondaryButtonText, focused && {color: '#000000'}]}>My List</Text>
              </>
            )}
          </Pressable>

          <Pressable
            style={({focused}) => [
              styles.actionIconButton,
              focused && styles.buttonFocused,
            ]}
          >
            {({focused}) => (
              <Icon name="thumb-up-outline" size={22} color={focused ? '#000000' : '#FFFFFF'} />
            )}
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000000',
    zIndex: 100,
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  backgroundMedia: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradientLeft: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '65%',
    zIndex: 1,
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.55,
    zIndex: 2,
  },
  contentContainer: {
    position: 'absolute',
    left: 60,
    top: '18%',
    width: '45%',
    paddingRight: 10,
    zIndex: 3,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  detailLabel: {
    color: colors.primary || '#E50914',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: '#A3A3A3',
    fontSize: 14,
    fontWeight: '500',
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  closeButtonFocused: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
    transform: [{scale: 1.1}],
  },
  title: {
    fontSize: 52,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: -0.5,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 6,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    gap: 12,
  },
  matchText: {
    color: '#46D369',
    fontWeight: '800',
    fontSize: 15,
  },
  metadataText: {
    color: '#E5E5E5',
    fontWeight: '600',
    fontSize: 15,
  },
  metadataBadge: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  metadataBadgeText: {
    color: '#E5E5E5',
    fontSize: 12,
    fontWeight: '700',
  },
  resolutionBadge: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  resolutionBadgeText: {
    color: '#A3A3A3',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: '#E5E5E5',
    lineHeight: 26,
    marginBottom: 36,
    fontWeight: '400',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  actionIconButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(42, 42, 42, 0.75)',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  playButton: {
    backgroundColor: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: 'rgba(42, 42, 42, 0.75)',
  },
  playButtonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonFocused: {
    transform: [{scale: 1.06}],
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
  },
});