import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Pressable,
  ActivityIndicator,
  useTVEventHandler,
} from 'react-native';
import Video, {OnProgressData} from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import type {CatalogItem} from '../api/catalog';
import {colors} from '../theme/colors';

const {width, height} = Dimensions.get('window');

function getVideoSource(item: CatalogItem) {
  const uri = item.hlsManifestUrl || item.videoUrl;
  if (!uri) return null;

  return {
    uri,
    ...(uri.endsWith('.m3u8') ? {type: 'm3u8'} : {}),
  };
}

const HIDE_TIMEOUT = 5000;
const SEEK_AMOUNT = 10; // seconds
const SKIP_INTRO_AMOUNT = 90; // seconds

export default function Player({
  item,
  onClose,
}: {
  item: CatalogItem;
  onClose: () => void;
}) {
  const [showUI, setShowUI] = useState(true);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(true);
  
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const videoRef = useRef<any>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const source = getVideoSource(item);

  const startHideTimer = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => setShowUI(false));
    }, HIDE_TIMEOUT);
  };

  const showControls = () => {
    setShowUI(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
    startHideTimer();
  };

  useEffect(() => {
    startHideTimer();
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [paused]); // Restart timer if paused changes

  useTVEventHandler((evt) => {
    if (evt && evt.eventType !== 'blur' && evt.eventType !== 'focus') {
      showControls();
    }
  });

  const handleError = (event: any) => {
    const details =
      event?.error?.errorString ||
      event?.error?.errorException ||
      JSON.stringify(event);
    setPlaybackError(details);
  };

  const onProgress = (data: OnProgressData) => {
    setCurrentTime(data.currentTime);
  };

  const onLoad = (data: { duration: number }) => {
    setDuration(data.duration);
  };

  const handleSeek = (seconds: number) => {
    if (videoRef.current) {
      const newTime = Math.max(0, Math.min(currentTime + seconds, duration));
      videoRef.current.seek(newTime);
      setCurrentTime(newTime);
      showControls();
    }
  };

  const togglePause = () => {
    setPaused(!paused);
    showControls();
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <Pressable style={styles.container} onPress={showControls}>
      {/* VIDEO */}
      {source ? (
        <Video
          ref={videoRef}
          source={source}
          style={styles.video}
          controls={false}
          resizeMode="contain" // Contain ensures full frame is visible
          poster={item.thumbnail}
          posterResizeMode="cover"
          paused={paused}
          onError={handleError}
          onProgress={onProgress}
          onLoad={onLoad}
          onLoadStart={() => setIsBuffering(true)}
          onReadyForDisplay={() => setIsBuffering(false)}
          onBuffer={({isBuffering}) => setIsBuffering(isBuffering)}
          bufferConfig={{
            minBufferMs: 15000,
            maxBufferMs: 50000,
            bufferForPlaybackMs: 2500,
            bufferForPlaybackAfterRebufferMs: 5000
          }}
          progressUpdateInterval={500}
        />
      ) : (
        <View style={styles.fallback}>
          <Text style={styles.fallbackTitle}>No Video Available</Text>
          <Text style={styles.fallbackText}>
            This content does not have a playable stream.
          </Text>
        </View>
      )}

      {/* BUFFERING LOADER */}
      {isBuffering && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      )}

      {/* CONTROLS OVERLAY */}
      {showUI && (
        <Animated.View style={[styles.overlay, {opacity: fadeAnim}]}>
          <View style={styles.darkOverlay} />
          <View style={styles.bottomFade} />
          
          {/* TOP BAR */}
          <View style={styles.topBar}>
            <Text numberOfLines={1} style={styles.title}>
              {item.title}
            </Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* CENTER CONTROLS */}
          <View style={styles.centerControls}>
            <Pressable
              onPress={() => handleSeek(-SEEK_AMOUNT)}
              style={({focused}) => [styles.controlBtn, focused && styles.btnFocused]}
            >
              {({focused}) => <Icon name="rewind-10" size={56} color={focused ? colors.primary : '#FFF'} />}
            </Pressable>

            <Pressable
              onPress={togglePause}
              style={({focused}) => [styles.controlBtn, focused && styles.btnFocused]}
            >
              {({focused}) => (
                <Icon name={paused ? "play" : "pause"} size={72} color={focused ? colors.primary : '#FFF'} />
              )}
            </Pressable>

            <Pressable
              onPress={() => handleSeek(SEEK_AMOUNT)}
              style={({focused}) => [styles.controlBtn, focused && styles.btnFocused]}
            >
              {({focused}) => <Icon name="fast-forward-10" size={56} color={focused ? colors.primary : '#FFF'} />}
            </Pressable>
          </View>

          {/* BOTTOM PROGRESS AND EXTRA ACTIONS */}
          <View style={styles.bottomBar}>
            <View style={styles.actionRow}>
              <Pressable
                onPress={() => handleSeek(SKIP_INTRO_AMOUNT)}
                style={({focused}) => [styles.actionBtn, focused && styles.actionBtnFocused]}
              >
                {({focused}) => (
                  <Text style={[styles.actionBtnText, focused && {color: colors.primary}]}>
                    Skip Intro
                  </Text>
                )}
              </Pressable>

              <Pressable
                onPress={() => setShowUI(false)}
                style={({focused}) => [styles.actionBtn, focused && styles.actionBtnFocused]}
              >
                {({focused}) => (
                  <Text style={[styles.actionBtnText, focused && {color: colors.primary}]}>
                    Resume
                  </Text>
                )}
              </Pressable>
            </View>
            
            <View style={styles.progressRow}>
              <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: `${progressPercentage}%` }]} />
              </View>
              <Text style={styles.timeText}>{formatTime(duration)}</Text>
            </View>
          </View>
        </Animated.View>
      )}

      {/* ERROR OVERLAY */}
      {playbackError && (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>Playback Error</Text>
          <Text style={styles.errorText} numberOfLines={3}>
            {playbackError}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    width,
    height,
    backgroundColor: colors.background,
  },
  video: {
    width,
    height,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    width,
    height: 250,
    backgroundColor: 'rgba(0,0,0,0.7)', // Safe fade fallback
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
    paddingTop: 30,
    zIndex: 10,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    flex: 1,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 10,
  },
  closeBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  closeText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  centerControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 60,
    zIndex: 10,
  },
  controlBtn: {
    padding: 10,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  btnFocused: {
    borderColor: colors.focus,
    transform: [{scale: 1.1}],
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  bottomBar: {
    paddingHorizontal: 40,
    paddingBottom: 40,
    zIndex: 10,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 20,
  },
  timeText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    marginBottom: 20,
  },
  actionBtn: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  actionBtnFocused: {
    borderColor: colors.focus,
    backgroundColor: 'rgba(255,255,255,0.9)',
    transform: [{scale: 1.05}],
  },
  actionBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  fallback: {
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111',
  },
  fallbackTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  fallbackText: {
    color: '#aaa',
    textAlign: 'center',
  },
  errorBox: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(20,20,20,0.9)',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  errorTitle: {
    color: '#ff6b6b',
    fontWeight: '700',
    marginBottom: 4,
  },
  errorText: {
    color: '#fff',
    fontSize: 12,
  },
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
});