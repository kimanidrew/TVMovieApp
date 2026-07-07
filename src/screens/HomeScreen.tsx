import React, { useMemo, useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  StatusBar,
  BackHandler,
  findNodeHandle,
} from 'react-native';
import { TVFocusGuideView } from 'react-native'; // CRITICAL: Import TV Focus layout wrappers

import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import Sidebar, { NavItem } from '../components/Sidebar';
import MovieDetails from '../components/MovieDetails';
import Player from '../components/Player';
import Header from '../components/Header';

import { CatalogItem, CatalogSection, posterSections } from '../api/catalog';
import { useTvScroll } from '../hooks/useTvScroll';

interface Props {
  sections: CatalogSection[];
}

export default function HomeScreen({ sections }: Props) {
  const {
    scrollViewRef,
    sidebarFocusTarget,
    setSidebarFocusTarget,
    handleSectionFocus,
  } = useTvScroll();

  const [featured, setFeatured] = useState<CatalogItem | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<CatalogItem | null>(null);
  const [playingMovie, setPlayingMovie] = useState<CatalogItem | null>(null);
  const [activeTab, setActiveTab] = useState('TV Shows');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeNav, setActiveNav] = useState('home');
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  const sidebarWidth = useRef(new Animated.Value(80)).current;
  const sidebarOverlayOpacity = useRef(new Animated.Value(0)).current;
  const sidebarFirstItemRef = useRef<any>(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  const reversedSections = useMemo(
    () =>
      (sections || [])
        .slice()
        .reverse()
        .map((section) => ({
          ...section,
          items: section.items.slice().reverse(),
        })),
    [sections]
  );

  const allMovies = useMemo(
    () => reversedSections.flatMap((section) => section.items || []),
    [reversedSections]
  );

  const posterRows = useMemo(() => posterSections || [], []);

  useEffect(() => {
    if (reversedSections[0]?.items[0] && !featured) {
      setFeatured(reversedSections[0].items[0]);
    }
  }, [reversedSections, featured]);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 150],
    outputRange: [1, 0.0],
    extrapolate: 'clamp',
  });

  useEffect(() => {
    Animated.parallel([
      Animated.timing(sidebarWidth, {
        toValue: sidebarExpanded ? 240 : 80,
        duration: 220,
        useNativeDriver: false,
      }),
      Animated.timing(sidebarOverlayOpacity, {
        toValue: sidebarExpanded ? 1 : 0,
        duration: 220,
        useNativeDriver: false,
      }),
    ]).start();
  }, [sidebarExpanded, sidebarWidth, sidebarOverlayOpacity]);

  // Safely extract and assign the reference node handle target for incoming left-actions
  useEffect(() => {
    if (sidebarFirstItemRef.current) {
      const node = findNodeHandle(sidebarFirstItemRef.current);
      setSidebarFocusTarget(node);
    }
  }, [sidebarFirstItemRef.current, setSidebarFocusTarget]);

  useEffect(() => {
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      if (playingMovie) {
        setPlayingMovie(null);
        return true;
      }
      if (selectedMovie) {
        setSelectedMovie(null);
        return true;
      }
      return false;
    });
    return () => back.remove();
  }, [playingMovie, selectedMovie]);

  const navigationItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'browse', label: 'Browse', icon: 'movie-search' },
    { id: 'my_list', label: 'My List', icon: 'playlist-star' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Animated.View
        pointerEvents={sidebarExpanded ? 'auto' : 'none'}
        style={[styles.overlay, { opacity: sidebarOverlayOpacity }]}
      />

      <Sidebar
        items={navigationItems}
        active={activeNav}
        expanded={sidebarExpanded}
        width={sidebarWidth}
        firstItemRef={sidebarFirstItemRef}
        onSelect={(id) => setActiveNav(id)}
        onExpand={() => setSidebarExpanded(true)}
        onCollapse={() => setSidebarExpanded(false)}
      />

      {/* 
        CRITICAL TV NAVIGATION CHANGE:
        We wrap the content panel with TVFocusGuideView. When a user navigates LEFT 
        past the edge of your list rows, the focus engine catches it and redirects 
        smoothly right into the tracked sidebar item node.
      */}
      <TVFocusGuideView 
        style={styles.mainContent}
        trapFocusLeft={false}
      >
        <Header
          opacity={headerOpacity}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
        />

        <Animated.ScrollView
          ref={scrollViewRef as any}
          showsVerticalScrollIndicator={false}
          scrollEventThrottle={16}
          nestedScrollEnabled={true}
          removeClippedSubviews={true}
          snapToAlignment="center"
          decelerationRate="fast"
          contentContainerStyle={styles.scrollContent}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: true }
          )}
        >
          <View
            style={styles.heroWrapperContainer}
            onFocus={() => handleSectionFocus(null, true)}
          >
            {featured && (
              <Hero
                item={featured}
                onPlay={() => setPlayingMovie(featured)}
                onInfo={() => setSelectedMovie(featured)}
                onFocusSection={() => handleSectionFocus(null, true)}
              />
            )}
          </View>

          <View style={styles.listContainer}>
            {allMovies && allMovies.length > 0 && (
              <MovieRow
                key="action_all_movies"
                title="Trending Now"
                items={allMovies}
                layout="portrait"
                showInfo={false}
                preferredFocus={false}
                sidebarFocusTarget={sidebarFocusTarget}
                onHighlight={setFeatured}
                onSelect={setSelectedMovie}
                onRowFocused={(node) => handleSectionFocus(node, false)}
              />
            )}

            {posterRows?.map((section) => (
              <MovieRow
                key={section.id}
                title={section.title}
                items={section.items}
                layout="portrait"
                showInfo={false}
                preferredFocus={false}
                sidebarFocusTarget={sidebarFocusTarget}
                onHighlight={setFeatured}
                onSelect={setSelectedMovie}
                onRowFocused={(node) => handleSectionFocus(node, false)}
              />
            ))}

            {reversedSections?.map((section) => (
              <MovieRow
                key={section.id}
                title={section.title}
                items={section.items}
                layout="portrait"
                showInfo={false}
                preferredFocus={false}
                sidebarFocusTarget={sidebarFocusTarget}
                onHighlight={setFeatured}
                onSelect={setSelectedMovie}
                onRowFocused={(node) => handleSectionFocus(node, false)}
              />
            ))}
          </View>

          <View style={{ height: 140 }} />
        </Animated.ScrollView>
      </TVFocusGuideView>

      {selectedMovie && (
        <MovieDetails
          item={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onPlay={() => {
            setPlayingMovie(selectedMovie);
            setSelectedMovie(null);
          }}
        />
      )}

      {playingMovie && (
        <Player item={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  mainContent: {
    flex: 1,
    marginLeft: 80, 
    backgroundColor: '#000000',
    position: 'relative',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.85)',
    zIndex: 9,
  },
  scrollContent: {
    position: 'relative',
    backgroundColor: '#000000',
  },
  heroWrapperContainer: {
    width: '100%',
    paddingTop: 0,
    backgroundColor: '#000000',
    zIndex: 0,
  },
  listContainer: {
    backgroundColor: '#000000',
    paddingTop: 10,
    gap: 40,
  },
});