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
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.container, {opacity: fadeAnim}]}>
      {/* BACKGROUND VIDEO PREVIEW (Muted) OR IMAGE */}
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
          />
        ) : (
          <Image source={{uri: item.thumbnail}} style={styles.backgroundMedia} />
        )}
        
        {/* GRADIENT MASKS */}
        <View style={styles.gradientLeft} />
        <View style={styles.gradientBottom} />
      </View>

      {/* CONTENT */}
      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        
        <View style={styles.metadataRow}>
          <Text style={styles.metadataText}>2026</Text>
          <View style={styles.metadataBadge}>
            <Text style={styles.metadataBadgeText}>TV-MA</Text>
          </View>
          <Text style={styles.metadataText}>2h 15m</Text>
          <View style={styles.metadataBadge}>
            <Text style={styles.metadataBadgeText}>4K Ultra HD</Text>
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
                <Icon name="play" size={28} color={focused ? colors.primary : '#000'} style={{marginRight: 8}} />
                <Text style={[styles.playButtonText, focused && {color: colors.primary}]}>Play</Text>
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
                <Icon name="plus" size={28} color={focused ? '#000' : colors.text} style={{marginRight: 8}} />
                <Text style={[styles.secondaryButtonText, focused && {color: '#000'}]}>My List</Text>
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
              <Icon name="thumb-up-outline" size={24} color={focused ? '#000' : colors.text} />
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
    backgroundColor: colors.background,
    zIndex: 100, // Top level over MainApp
  },
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  backgroundMedia: {
    width: '100%',
    height: '100%',
  },
  gradientLeft: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: '50%', // Simulates fade from left
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: height * 0.4,
    backgroundColor: 'rgba(0,0,0,0.8)', // Simulates fade from bottom
  },
  contentContainer: {
    position: 'absolute',
    left: '5%',
    top: '25%',
    width: '45%',
  },
  title: {
    fontSize: 64,
    fontWeight: '900',
    color: colors.text,
    marginBottom: 20,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 10,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  metadataText: {
    color: '#46D369', // Netflix typical green match text
    fontWeight: 'bold',
    fontSize: 16,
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
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 18,
    color: colors.text,
    lineHeight: 28,
    marginBottom: 40,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 5,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  actionIconButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(42,42,42,0.6)',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  playButton: {
    backgroundColor: colors.text,
  },
  secondaryButton: {
    backgroundColor: 'rgba(42,42,42,0.6)',
  },
  playButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonFocused: {
    transform: [{scale: 1.05}],
    borderColor: colors.focus, // White outline
    backgroundColor: colors.text,
    shadowColor: colors.focus,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
  },
});
