import React from 'react';
import { StyleSheet, View, Text, Pressable, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchInput from './SearchInput';

const SEARCH_TABS = ['TV Shows', 'Movies', 'Categories'];

interface HomeHeaderProps {
  opacity: Animated.AnimatedInterpolation<string | number>;
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchQuery: string;
  onSearchQueryChange: (text: string) => void;
}

export default function Header({
  opacity,
  activeTab,
  onTabChange,
  searchQuery,
  onSearchQueryChange,
}: HomeHeaderProps) {
  return (
    <Animated.View style={[styles.headerWrapper, { opacity }]}>
      <SafeAreaView style={styles.floatingHeader} edges={['top']}>
        <View style={styles.topRow}>
          <Text style={styles.brand}>MOVIEFLIX</Text>
          <View style={styles.tabs}>
            {SEARCH_TABS.map((tab) => (
              <Pressable
                key={tab}
                onPress={() => onTabChange(tab)}
                hasTVPreferredFocus={tab === 'TV Shows'}
                style={({ focused }) => [
                  styles.tabButton,
                  activeTab === tab && styles.tabButtonActive,
                  focused && styles.tabButtonFocused,
                ]}
              >
                <Text style={[styles.tabLabel, activeTab === tab && styles.tabLabelActive]}>
                  {tab}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <SearchInput query={searchQuery} onChangeQuery={onSearchQueryChange} />
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingBottom: 4,
  },
  floatingHeader: {
    backgroundColor: 'transparent',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 60,
    height: 68,
  },
  brand: {
    color: '#E50914',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  tabButtonActive: {
    backgroundColor: 'transparent',
  },
  tabButtonFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  tabLabel: {
    color: '#E5E5E5',
    fontSize: 14,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});