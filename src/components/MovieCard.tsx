import React, {memo, useMemo, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {CatalogItem} from '../api/catalog';
import {colors} from '../theme/colors';

type LayoutType =
  | 'landscape-large'
  | 'landscape'
  | 'portrait';

interface Props {
  item: CatalogItem;
  layout?: LayoutType;
  preferredFocus?: boolean;
  showInfo?: boolean;
  nextFocusLeft?: number | null;
  onPress: () => void;
  onFocus: () => void;
}

function MovieCard({
  item,
  layout = 'landscape',
  preferredFocus = false,
  showInfo = true,
  nextFocusLeft,
  onPress,
  onFocus,
}: Props) {
  const {width: screenWidth} = useWindowDimensions();
  const [focused, setFocused] = useState(false);

  const size = useMemo(() => {
    if (layout === 'landscape-large') {
      const width = Math.min(520, Math.round(screenWidth * 0.55));
      return {
        width,
        height: Math.round(width * 0.56),
      };
    }

    if (layout === 'landscape') {
      const width = Math.min(320, Math.round(screenWidth * 0.33));
      return {
        width,
        height: Math.round(width * 0.58),
      };
    }

    const width = Math.min(200, Math.round(screenWidth * 0.22));
    return {
      width,
      height: Math.round(width * 1.45),
    };
  }, [layout, screenWidth]);

  return (
    <Pressable
      hasTVPreferredFocus={preferredFocus}
      nextFocusLeft={nextFocusLeft ?? undefined}
      onPress={onPress}
      onFocus={() => {
        setFocused(true);
        onFocus();
      }}
      onBlur={() => {
        setFocused(false);
      }}
      style={styles.pressable}>
      <View
        style={[
          styles.card,
          {
            width: size.width,
            height: size.height,
            borderRadius: layout === 'portrait' ? 0 : 16,
          },
          focused && styles.cardFocused,
        ]}>
        <Image
          source={{uri: item.thumbnail}}
          style={styles.image}
        />

        <View style={styles.overlay} />

        {focused && showInfo && (
          <>
            <View style={styles.gradient} />

            <View style={styles.info}>
              <Text
                numberOfLines={1}
                style={styles.title}>
                {item.title}
              </Text>

              <View style={styles.meta}>
                <Text style={styles.rating}>
                  ★ 8.7
                </Text>

                <Text style={styles.year}>
                  2025
                </Text>

                <Icon
                  name="motion-play"
                  size={16}
                  color="#FFF"
                />
              </View>
            </View>
          </>
        )}
      </View>
    </Pressable>
  );
}

export default memo(MovieCard);

const styles = StyleSheet.create({
  pressable: {
    marginRight: 12,
  },

  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#111',
    borderWidth: 3,
    borderColor: 'transparent',
  },

  cardFocused: {
    borderColor: colors.primary,
    zIndex: 100,
  },

  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.20)',
  },

  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 110,
    backgroundColor: 'rgba(0,0,0,0.92)',
  },

  info: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 12,
  },

  title: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 8,
  },

  meta: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rating: {
    color: '#FFD54F',
    fontWeight: '700',
    fontSize: 13,
    marginRight: 12,
  },

  year: {
    color: '#DDD',
    fontWeight: '600',
    fontSize: 13,
    marginRight: 12,
  },

  playIcon: {
    marginLeft: 6,
  },
});