import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {colors} from '../theme/colors';

const {width, height} = Dimensions.get('window');

interface Profile {
  id: string;
  name: string;
  color: string;
  icon: string;
}

const PROFILES: Profile[] = [
  {id: '1', name: 'John Doe', color: colors.primary, icon: 'account'},
  {id: '2', name: 'Kids', color: '#FF007F', icon: 'emoticon-happy'},
  {id: '3', name: 'Guest', color: '#B0B3C9', icon: 'account-outline'},
];

interface Props {
  onSelect: (profile: Profile) => void;
}

export default function ProfileSelector({onSelect}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Who's watching?</Text>
      
      <View style={styles.profilesRow}>
        {PROFILES.map((profile, index) => (
          <Pressable
            key={profile.id}
            onPress={() => onSelect(profile)}
            style={({focused, pressed}) => [
              styles.profileContainer,
              focused && styles.profileContainerFocused,
              pressed && styles.profileContainerPressed,
            ]}
          >
            {({focused}) => (
              <>
                <View
                  style={[
                    styles.avatar,
                    {backgroundColor: 'rgba(255,255,255,0.05)'},
                    focused && {borderColor: profile.color, borderWidth: 4},
                  ]}
                >
                  <Icon
                    name={profile.icon}
                    size={64}
                    color={focused ? profile.color : '#7c7f96'}
                    style={focused ? styles.iconFocused : null}
                  />
                </View>
                <Text style={[styles.name, focused && {color: colors.text}]}>
                  {profile.name}
                </Text>
              </>
            )}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: colors.background, // Deep premium dark background
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 60,
    letterSpacing: 1,
  },
  profilesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 40,
  },
  profileContainer: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  profileContainerFocused: {
    transform: [{scale: 1.1}],
  },
  profileContainerPressed: {
    transform: [{scale: 1.05}],
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderColor: 'transparent',
    borderWidth: 4,
  },
  iconFocused: {
    textShadowColor: 'rgba(255, 255, 255, 0.4)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 10,
  },
  name: {
    fontSize: 22,
    color: '#7c7f96',
    fontWeight: '600',
  },
});
