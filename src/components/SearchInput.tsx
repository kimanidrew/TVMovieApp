import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, TextInput, Pressable, Animated, Easing } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface SearchInputProps {
  query: string;
  onChangeQuery: (text: string) => void;
}

export default function SearchInput({ query, onChangeQuery }: SearchInputProps) {
  const inputRef = useRef<TextInput>(null);
  const [searchFocused, setSearchFocused] = useState(false);

  const gradientAnim = useRef(new Animated.Value(0)).current;
  const borderFadeAnim = useRef(new Animated.Value(0)).current;
  const gradientLoop = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (searchFocused) {
      Animated.timing(borderFadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();

      gradientAnim.setValue(0);
      gradientLoop.current = Animated.loop(
        Animated.timing(gradientAnim, {
          toValue: 1,
          duration: 3000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
      gradientLoop.current.start();
    } else {
      if (gradientLoop.current) gradientLoop.current.stop();
      gradientAnim.setValue(0);

      Animated.timing(borderFadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [searchFocused, borderFadeAnim, gradientAnim]);

  const gradientTranslateX = gradientAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 0],
  });

  return (
    <View style={styles.searchRow}>
      <Pressable
        onPress={() => inputRef.current?.focus()}
        style={styles.searchContainer}
      >
        <View style={styles.animatedBorderFrame}>
          <Animated.View
            style={[
              StyleSheet.absoluteFillObject,
              {
                opacity: borderFadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [1, 0],
                }),
              },
            ]}
          >
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.15)', 'rgba(255, 255, 255, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFillObject}
            />
          </Animated.View>

          <Animated.View
            style={[
              styles.gradientTrack,
              {
                opacity: borderFadeAnim,
                transform: [{ translateX: gradientTranslateX }],
              },
            ]}
          >
            <LinearGradient
              colors={['#E50914', '#8A2BE2', '#00F0FF', '#FFD700', '#E50914']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFillObject}
            />
          </Animated.View>
        </View>

        <View style={styles.searchBar}>
          <Icon name="magnify" size={22} color={searchFocused ? '#FFF' : '#888'} />
          <TextInput
            ref={inputRef}
            style={[styles.searchInput, searchFocused && styles.searchInputFocused]}
            value={query}
            onChangeText={onChangeQuery}
            placeholder="Search titles, genres, people"
            placeholderTextColor="#888888"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            cursorColor="#E50914"
            showSoftInputOnFocus={true}
          />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchRow: {
    paddingHorizontal: 60,
    paddingVertical: 8,
  },
  searchContainer: {
    width: '100%',
    height: 50,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animatedBorderFrame: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 25,
    overflow: 'hidden',
  },
  gradientTrack: {
    width: '200%',
    height: '100%',
  },
  searchBar: {
    position: 'absolute',
    top: 1.5,
    left: 1.5,
    right: 1.5,
    bottom: 1.5,
    borderRadius: 24,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(15, 15, 15, 0.7)',
  },
  searchInput: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '400',
    flex: 1,
    paddingVertical: 0,
    height: '100%',
  },
  searchInputFocused: {
    color: '#FFFFFF',
  },
});