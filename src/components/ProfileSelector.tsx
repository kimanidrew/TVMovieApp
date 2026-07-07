import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  TVFocusGuideView,
  ImageBackground,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const {width, height} = Dimensions.get('window');

export interface Profile {
  id: string;
  name: string;
  color: string;
  icon: string;
}

// Mocking 6 profiles to show capacity bounds handling
const PROFILES: Profile[] = [
  {id: '1', name: 'John Doe', color: '#E50914', icon: 'account'},
  {id: '2', name: 'Kids', color: '#FFB000', icon: 'baby-face-outline'},
  {id: '3', name: 'Anime', color: '#2F80ED', icon: 'emoticon-cool-outline'},
  {id: '4', name: 'Family', color: '#27AE60', icon: 'account-group'},
  {id: '5', name: 'Gaming', color: '#9B51E0', icon: 'controller-classic-outline'},
  {id: '6', name: 'Add Profile', color: '#7C7C7C', icon: 'plus'},
];

interface Props {
  onSelect: (profile: Profile) => void;
}

interface ProfileCardProps {
  profile: Profile;
  isFirst: boolean;
  onPress: () => void;
}

// Isolated sub-component handling individual focus animations smoothly
function ProfileCard({profile, isFirst, onPress}: ProfileCardProps) {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const borderOpacity = useRef(new Animated.Value(0)).current;

  const handleFocus = (isFocused: boolean) => {
    Animated.parallel([
      Animated.timing(scaleValue, {
        toValue: isFocused ? 1.08 : 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(borderOpacity, {
        toValue: isFocused ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const isAddButton = profile.id === '6';

  return (
    <Pressable
      hasTVPreferredFocus={isFirst}
      onFocus={() => handleFocus(true)}
      onBlur={() => handleFocus(false)}
      onPress={onPress}
      style={styles.cardContainer}>
      {({focused}) => (
        <Animated.View style={[styles.card, {transform: [{scale: scaleValue}]}]}>
          <View style={[styles.avatarWrapper, focused && {borderColor: profile.color}]}>
            <Icon
              name={profile.icon}
              size={56}
              color={focused ? '#FFF' : isAddButton ? '#555' : '#BBB'}
            />
          </View>
          <Text
            numberOfLines={1}
            style={[
              styles.name,
              focused && styles.nameFocused,
              isAddButton && !focused && {color: '#555'},
            ]}>
            {profile.name}
          </Text>
        </Animated.View>
      )}
    </Pressable>
  );
}

export default function ProfileSelector({onSelect}: Props) {
  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80',
      }}
      style={styles.container}
      resizeMode="cover">
      
      {/* High Contrast Cinematic Color Balancing Layers */}
      <LinearGradient
        colors={['rgba(0,0,0,0.85)', 'rgba(0,0,0,0.55)', 'rgba(0,0,0,0.95)']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <View style={styles.contentWrapper}>
        <View style={styles.header}>
          <Text style={styles.logo}>MOVIEFLIX</Text>
          <Text style={styles.title}>Who's watching?</Text>
        </View>

        <TVFocusGuideView autoFocus trapFocusLeft trapFocusRight style={styles.focusGuide}>
          <View style={styles.gridRow}>
            {PROFILES.map((profile, index) => (
              <ProfileCard
                key={profile.id}
                profile={profile}
                isFirst={index === 0}
                onPress={() => onSelect(profile)}
              />
            ))}
          </View>
        </TVFocusGuideView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: '#000',
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 80,
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logo: {
    color: '#E50914',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 4,
  },
  title: {
    color: '#FFF',
    fontSize: 52,
    fontWeight: '700',
    marginTop: 16,
    letterSpacing: -0.5,
  },
  focusGuide: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '100%',
    gap: 24,
  },
  cardContainer: {
    // Dynamically splits space ensuring up to 6 cards sit comfortably inline without wrapping
    width: Math.min(160, (width - 240) / 6), 
    alignItems: 'center',
  },
  card: {
    width: '100%',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    backgroundColor: '#141414',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
    marginBottom: 16,
  },
  name: {
    color: '#808080',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
    paddingHorizontal: 4,
  },
  nameFocused: {
    color: '#FFF',
    fontWeight: '700',
  },
});