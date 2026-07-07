import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TVFocusGuideView } from 'react-native';
import { colors } from '../theme/colors';

// We will use native onBlur for closing the sidebar

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}

interface Props {
  items: NavItem[];
  active: string;
  expanded: boolean;
  width: Animated.Value;
  firstItemRef: React.RefObject<any>;
  onSelect: (id: string) => void;
  onExpand: () => void;
  onCollapse: () => void;
}

export default function Sidebar({
  items,
  active,
  expanded,
  width,
  firstItemRef,
  onSelect,
  onExpand,
  onCollapse,
}: Props) {
  const blurTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleFocus = () => {
    if (blurTimeout.current) {
      clearTimeout(blurTimeout.current);
      blurTimeout.current = null;
    }
    onExpand();
  };

  const handleBlur = () => {
    if (blurTimeout.current) {
      clearTimeout(blurTimeout.current);
    }
    blurTimeout.current = setTimeout(() => {
      onCollapse();
      blurTimeout.current = null;
    }, 150);
  };

  React.useEffect(() => {
    return () => {
      if (blurTimeout.current) {
        clearTimeout(blurTimeout.current);
      }
    };
  }, []);

  return (
    <Animated.View style={[styles.sidebar, { width }]}>
      <TVFocusGuideView 
        autoFocus 
        trapFocusLeft={true}
        trapFocusRight={false}
        style={styles.focusGuideWrapper}
      >
        
        {/* LOGO AREA */}
        <View style={[styles.logoContainer, expanded && styles.logoContainerExpanded]}>
          <Icon
            name="movie-open-play"
            size={36}
            color={colors.primary || '#E50914'}
          />
          {expanded && (
            <Text style={styles.logoText} numberOfLines={1}>
              MovieFlix
            </Text>
          )}
        </View>

        {/* NAVIGATION MENUS LAYOUT */}
        <View style={styles.menuContainer}>
          {items.map((item, index) => (
            <Pressable
              key={item.id}
              ref={index === 0 ? firstItemRef : undefined}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onPress={() => onSelect(item.id)}
              style={({ focused }) => [
                styles.item,
                active === item.id && styles.activeItem,
                focused && styles.focusedItem,
              ]}
              // Focus moves naturally on TV, onBlur will handle collapse
            >
              {({ focused }) => (
                <View style={styles.row}>
                  <View style={styles.iconContainer}>
                    <Icon
                      name={item.icon}
                      size={26}
                      color={
                        focused
                          ? '#FFFFFF'
                          : active === item.id
                          ? (colors.primary || '#E50914')
                          : '#888888'
                      }
                    />
                  </View>

                  {expanded && (
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.label,
                        active === item.id && styles.activeLabel,
                        focused && styles.focusedLabel,
                      ]}>
                      {item.label}
                    </Text>
                  )}
                </View>
              )}
            </Pressable>
          ))}
        </View>

        {/* BOTTOM USER ACCOUNT SPACE */}
        <Pressable
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={({ focused }) => [
            styles.profile,
            focused && styles.focusedItem,
          ]}
        >
          {({ focused }) => (
            <View style={styles.row}>
              <View style={[styles.avatar, focused && styles.avatarFocused]}>
                <Icon
                  name="account"
                  size={24}
                  color={focused ? '#FFFFFF' : '#888888'}
                />
              </View>

              {expanded && (
                <Text numberOfLines={1} style={[styles.profileName, focused && styles.focusedLabel]}>
                  John Doe
                </Text>
              )}
            </View>
          )}
        </Pressable>
      </TVFocusGuideView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#070707',
    overflow: 'hidden',
    zIndex: 100,
  },
  focusGuideWrapper: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 32,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 70,
    paddingHorizontal: 22,
  },
  logoContainerExpanded: {
    paddingHorizontal: 26,
  },
  logoText: {
    marginLeft: 14,
    fontSize: 26,
    fontWeight: '900',
    color: '#E50914',
    letterSpacing: 0.5,
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 12,
    gap: 4,
  },
  item: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 12,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  activeItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  focusedItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    transform: [{ scale: 1.04 }],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  iconContainer: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginLeft: 16,
    color: '#999999',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  activeLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  focusedLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  profile: {
    marginHorizontal: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 56,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1C1C1E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarFocused: {
    backgroundColor: '#E50914',
  },
  profileName: {
    marginLeft: 16,
    color: '#999999',
    fontSize: 15,
    fontWeight: '600',
  },
});