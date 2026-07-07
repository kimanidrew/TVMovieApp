import React, {memo, useCallback, useRef, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TVFocusGuideView,
  useWindowDimensions,
  findNodeHandle,
} from 'react-native';
import {CatalogItem} from '../api/catalog';
import MovieCard from './MovieCard';

type LayoutType =
  | 'landscape'
  | 'landscape-large'
  | 'portrait';

interface Props {
  title: string;
  items: CatalogItem[];
  layout?: LayoutType;
  showInfo?: boolean;
  onSelect: (item: CatalogItem) => void;
  onHighlight: (item: CatalogItem) => void;
  onRowFocused?: (node: number | null) => void;
  preferredFocus?: boolean;
  sidebarFocusTarget?: number | null;
}

function MovieRow({
  title,
  items,
  layout = 'landscape',
  showInfo = true,
  onSelect,
  onHighlight,
  onRowFocused,
  preferredFocus = false,
  sidebarFocusTarget,
}: Props) {
  const {width: screenWidth} = useWindowDimensions();
  const listRef = useRef<FlatList<CatalogItem>>(null);
  const rowContainerRef = useRef<View>(null);
  const itemSpacing = 15;

  const itemWidth = useMemo(() => {
    if (layout === 'landscape-large') {
      return Math.min(500, Math.round(screenWidth * 0.50));
    }

    if (layout === 'landscape') {
      return Math.min(280, Math.round(screenWidth * 0.28));
    }

    return Math.min(180, Math.round(screenWidth * 0.18));
  }, [layout, screenWidth]);

  const handleFocus = useCallback(
    (item: CatalogItem, index: number) => {
      onHighlight(item);
      
      if (onRowFocused) {
        const nodeHandle = findNodeHandle(rowContainerRef.current);
        onRowFocused(nodeHandle);
      }

      if (index >= 0 && index < items.length) {
        listRef.current?.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0.1, 
        });
      }
    },
    [onHighlight, onRowFocused, items.length],
  );


  return (
    <View ref={rowContainerRef} style={styles.container}>
      <View style={styles.rowHeader}>
        <Text style={styles.title}>{title}</Text>
      </View>

      <TVFocusGuideView
        autoFocus={preferredFocus}
        trapFocusUp={false}
        trapFocusDown={false}
        trapFocusLeft={false}
        trapFocusRight={false}>
        <FlatList
          ref={listRef}
          horizontal
          data={items}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          removeClippedSubviews={false}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={5}
          getItemLayout={(_, index) => ({
            length: itemWidth + itemSpacing,
            offset: (itemWidth + itemSpacing) * index,
            index,
          })}
          snapToInterval={itemWidth + itemSpacing}
          snapToAlignment="start"
          decelerationRate="fast"
          renderItem={({item, index}) => (
            <MovieCard
              item={item}
              layout={layout}
              showInfo={showInfo}
              preferredFocus={
                preferredFocus && index === 0
              }
              nextFocusLeft={
                index === 0 && sidebarFocusTarget ? sidebarFocusTarget : undefined
              }
              onPress={() => onSelect(item)}
              onFocus={() => handleFocus(item, index)}
            />
          )}
        />
      </TVFocusGuideView>
    </View>
  );
}

export default memo(MovieRow);

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
    backgroundColor: '#000',
  },
  rowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
    marginHorizontal: 15,
  },
  title: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  list: {
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    backgroundColor: '#000',
  },
});