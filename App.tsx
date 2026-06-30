/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useEffect, useState, useRef} from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  Dimensions,
  ScrollView,
  BackHandler,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {getCatalog, CatalogSection, CatalogItem} from './src/api/catalog';
import Player from './src/components/Player';
import SplashScreen from './src/components/SplashScreen';
import ProfileSelector from './src/components/ProfileSelector';
import ErrorBoundary from './src/components/ErrorBoundary';
import MovieDetails from './src/components/MovieDetails';
import {colors} from './src/theme/colors';

const {width, height} = Dimensions.get('window');
const CARD_WIDTH = Math.round(width * 0.22); // Enlarged base card width
type LayoutType = 'landscape-large' | 'portrait' | 'landscape-standard';
const NAV_ITEMS = [
  {label: 'Search', icon: 'magnify'},
  {label: 'Home', icon: 'home-outline'},
  {label: 'TV Shows', icon: 'television-classic'},
  {label: 'Movies', icon: 'filmstrip'},
  {label: 'My List', icon: 'plus'},
];

type AppState = 'splash' | 'profile' | 'main';

function MainApp() {
  const [sections, setSections] = useState<CatalogSection[]>([]);
  const [playing, setPlaying] = useState<CatalogItem | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<CatalogItem | null>(null);
  const [featured, setFeatured] = useState<CatalogItem | null>(null);
  const [activeNav, setActiveNav] = useState('Home');
  const [sidebarFocused, setSidebarFocused] = useState(false);
  
  // Animation for sidebar

  useEffect(() => {
    (async () => {
      try {
        const data = await getCatalog();
        setSections(data);
        setFeatured(data[0]?.items[0] ?? null);
      } catch (e) {
        console.error("Failed to load catalog", e);
      }
    })();
  }, []);

  useEffect(() => {
    const onBackPress = () => {
      if (playing) {
        setPlaying(null);
        return true;
      }
      if (selectedMovie) {
        setSelectedMovie(null);
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress,
    );
    return () => subscription.remove();
  }, [playing, selectedMovie]);

  // Hide sidebar completely when not focused
  const sidebarWidthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(sidebarWidthAnim, {
      toValue: sidebarFocused ? 240 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [sidebarFocused, sidebarWidthAnim]);

  const handleSelect = (item: CatalogItem) => {
    setSelectedMovie(item);
  };

  const updateFeatured = (item: CatalogItem) => {
    setFeatured(item);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <View style={styles.app}>
        {/* SIDEBAR */}
        <Animated.View style={[styles.sidebar, {width: sidebarWidthAnim}]}>
          <View style={styles.sidebarInner}>
            <View style={styles.sidebarLogoContainer}>
              <Icon name="movie-open-play" size={32} color={colors.primary} />
              {sidebarFocused && <Text style={styles.sidebarLogoText}>MovieFlix</Text>}
            </View>

            <View style={styles.navContainer}>
              {NAV_ITEMS.map((item, index) => (
                <Pressable
                  key={item.label}
                  onPress={() => setActiveNav(item.label)}
                  onFocus={() => setSidebarFocused(true)}
                  onBlur={() => setSidebarFocused(false)}
                  style={({focused}) => [
                    styles.sidebarItemWrapper,
                    activeNav === item.label && styles.sidebarItemActive,
                    focused && styles.sidebarItemFocused,
                  ]}
                >
                  {({focused}) => (
                    <View style={styles.sidebarItemRow}>
                      <Icon
                        name={item.icon}
                        size={28}
                        color={focused ? colors.primary : activeNav === item.label ? colors.text : colors.textTertiary}
                        style={styles.sidebarItemIcon}
                      />
                      {sidebarFocused && (
                        <Text
                          style={[
                            styles.sidebarItem,
                            activeNav === item.label && styles.sidebarItemActiveText,
                            focused && styles.sidebarItemFocusedText,
                          ]}
                          numberOfLines={1}
                        >
                          {item.label}
                        </Text>
                      )}
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
            
            <View style={{flex: 1}} />
            
            <Pressable
              onFocus={() => setSidebarFocused(true)}
              onBlur={() => setSidebarFocused(false)}
              style={({focused}) => [
                styles.sidebarProfileWrapper,
                focused && styles.sidebarItemFocused,
              ]}
            >
              <View style={styles.sidebarItemRow}>
                <View style={styles.profileAvatar}>
                  <Icon name="account" size={24} color={colors.primary} />
                </View>
                {sidebarFocused && <Text style={styles.sidebarProfileText}>John Doe</Text>}
              </View>
            </Pressable>
          </View>
        </Animated.View>

        {/* MAIN CONTENT */}
        <View style={styles.main}>
          <ScrollView contentContainerStyle={styles.content}>
            {featured ? (
              <View style={styles.heroContainer}>
                <Image source={{uri: featured.thumbnail}} style={styles.heroImage} />
                <View style={styles.heroGradientRight} />
                <View style={styles.heroGradientBottom} />
                <View style={styles.heroContent}>
                  <Text style={styles.heroLabel}>Featured Pick</Text>
                  <Text numberOfLines={2} style={styles.heroTitle}>
                    {featured.title}
                  </Text>
                  <Text numberOfLines={3} style={styles.heroDescription}>
                    {featured.description ?? 'Experience cinematic brilliance in 4K HDR. Now streaming exclusively on MovieFlix.'}
                  </Text>
                  <View style={styles.heroButtonsRow}>
                    <Pressable onPress={() => handleSelect(featured)} style={({focused}) => [
                      styles.heroButton,
                      focused && styles.heroButtonFocused,
                    ]}>
                      {({focused}) => (
                        <>
                          <Icon name="play" size={24} color={focused ? colors.primary : "#000"} style={{marginRight: 10}} />
                          <Text style={[styles.heroButtonText, focused && {color: colors.primary}]}>Play</Text>
                        </>
                      )}
                    </Pressable>
                    <Pressable style={({focused}) => [
                      styles.heroSecondaryButton,
                      focused && styles.heroButtonFocused,
                    ]}>
                      {({focused}) => (
                        <>
                          <Icon name="information-outline" size={24} color={focused ? "#0B0D17" : "#FFF"} style={{marginRight: 10}} />
                          <Text style={[styles.heroSecondaryButtonText, focused && {color: '#0B0D17'}]}>More Info</Text>
                        </>
                      )}
                    </Pressable>
                  </View>
                </View>
              </View>
            ) : null}

            {sections.map((section, index) => {
              let layout: LayoutType = 'landscape-standard';
              if (index === 0) layout = 'landscape-large';
              else if (index === 1) layout = 'portrait';
              
              return (
                <View key={section.id} style={[styles.section, index === 0 && {marginTop: -60}]}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <FlatList
                    data={section.items}
                    keyExtractor={item => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{paddingHorizontal: 24, paddingBottom: 20}}
                    renderItem={({item}) => (
                      <Card
                        item={item}
                        layoutType={layout}
                        onPress={() => handleSelect(item)}
                        onFocus={() => updateFeatured(item)}
                      />
                    )}
                  />
                </View>
              );
            })}
            
            <View style={styles.footerSpacer} />
          </ScrollView>
        </View>
      </View>

      {selectedMovie && !playing && (
        <MovieDetails
          item={selectedMovie}
          onPlay={() => setPlaying(selectedMovie)}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {playing && <Player item={playing} onClose={() => setPlaying(null)} />}
    </SafeAreaProvider>
  );
}

function Card({
  item,
  onPress,
  onFocus,
  layoutType,
}: {
  item: CatalogItem;
  onPress: () => void;
  onFocus: () => void;
  layoutType: LayoutType;
}) {
  const [focus, setFocus] = useState(false);

  let w = CARD_WIDTH;
  let h = Math.round(CARD_WIDTH * 0.5625);

  if (layoutType === 'landscape-large') {
    w = Math.round(CARD_WIDTH * 1.5);
    h = Math.round(w * 0.5625);
  } else if (layoutType === 'portrait') {
    w = Math.round(CARD_WIDTH * 0.8);
    h = Math.round(w * 1.5);
  }

  return (
    <Pressable
      style={[
        styles.card,
        {width: w, height: h},
        focus && styles.cardFocused,
      ]}
      onPress={onPress}
      onFocus={() => {
        setFocus(true);
        onFocus();
      }}
      onBlur={() => setFocus(false)}
      onPressIn={() => {
        setFocus(true);
        onFocus();
      }}
      onPressOut={() => setFocus(false)}
    >
      <Image source={{uri: item.thumbnail}} style={styles.thumb} />
      <View style={styles.cardOverlay} />
      {focus && (
        <View style={styles.cardContent}>
          <Text numberOfLines={1} style={styles.cardTitleFocused}>
            {item.title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('splash');
  const [selectedProfile, setSelectedProfile] = useState<any>(null);

  if (appState === 'splash') {
    return <SplashScreen onFinish={() => setAppState('profile')} />;
  }

  if (appState === 'profile') {
    return (
      <ProfileSelector
        onSelect={(profile) => {
          setSelectedProfile(profile);
          setAppState('main');
        }}
      />
    );
  }

  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.background, // Deep dark theme
  },
  sidebar: {
    backgroundColor: colors.semiTransparentOverlay, // Semi-transparent sidebar
    borderRightColor: colors.surfaceLight,
    borderRightWidth: 1,
    zIndex: 10,
    elevation: 10,
    overflow: 'hidden', // Ensure items dont spill when width is 0
  },
  sidebarInner: {
    flex: 1,
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center', // Default to center icons
  },
  sidebarLogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 60,
    paddingHorizontal: 20,
    width: '100%',
    overflow: 'hidden',
  },
  sidebarLogoText: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
    marginLeft: 16,
  },
  navContainer: {
    width: '100%',
    paddingHorizontal: 12,
  },
  sidebarItemWrapper: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    width: '100%',
    overflow: 'hidden',
  },
  sidebarItemFocused: {
    backgroundColor: colors.surfaceLight,
    borderColor: colors.focus,
    borderWidth: 2,
    shadowColor: colors.focus,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  sidebarItemActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  sidebarItemActiveText: {
    color: colors.text,
    fontWeight: '700',
  },
  sidebarItemFocusedText: {
    color: colors.text,
    fontWeight: '700',
  },
  sidebarItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sidebarItemIcon: {
    marginRight: 20,
  },
  sidebarItem: {
    color: '#A0A5C0',
    fontSize: 18,
  },
  sidebarProfileWrapper: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: '100%',
    overflow: 'hidden',
    marginBottom: 10,
  },
  profileAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 240, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  sidebarProfileText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  main: {
    flex: 1,
  },
  content: {
    paddingBottom: 40,
  },
  heroContainer: {
    width: '100%',
    height: height * 0.75, // 75% of screen height
    position: 'relative',
    backgroundColor: colors.background,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  heroGradientRight: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11, 13, 23, 0.6)', 
    width: '60%', // Simulating horizontal gradient fade
  },
  heroGradientBottom: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 300,
    backgroundColor: 'rgba(11, 13, 23, 0.8)', // Simulating vertical fade to match background
  },
  heroContent: {
    position: 'absolute',
    bottom: 120,
    left: 40,
    width: '50%',
    zIndex: 2,
  },
  heroLabel: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.text,
    fontSize: 52,
    fontWeight: '900',
    marginBottom: 20,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: {width: 0, height: 2},
    textShadowRadius: 10,
  },
  heroDescription: {
    color: '#D0D3E7',
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 30,
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 5,
  },
  heroButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  heroSecondaryButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  heroButtonFocused: {
    borderColor: colors.focus,
    transform: [{scale: 1.05}],
    backgroundColor: 'rgba(255,255,255,0.9)',
    shadowColor: colors.focus,
    shadowOffset: {width: 0, height: 0},
    shadowOpacity: 0.8,
    shadowRadius: 15,
    elevation: 10,
  },
  heroButtonText: {
    color: '#000000',
    fontWeight: '800',
    fontSize: 18,
  },
  heroSecondaryButtonText: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 18,
  },
  section: {
    marginBottom: 40,
    zIndex: 5,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    marginBottom: 16,
    paddingHorizontal: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  card: {
    marginRight: 16,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.surfaceLight,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  cardFocused: {
    borderColor: colors.focus,
    transform: [{scale: 1.05}, {translateY: -10}],
    shadowColor: colors.focus,
    shadowOpacity: 0.6,
    shadowRadius: 15,
    shadowOffset: {width: 0, height: 8},
    elevation: 8,
    zIndex: 10,
  },
  thumb: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.8)', // Fade background for text
  },
  cardTitleFocused: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 14,
  },
  footerSpacer: {
    height: 100,
  },
});
