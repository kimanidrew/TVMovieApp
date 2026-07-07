import { useCallback, useRef, useState } from 'react';
import { ScrollView, Dimensions } from 'react-native';
import { measureRelativeLayout } from '../utils/focusLayout';

const SCREEN_HEIGHT = Dimensions.get('window').height;

export function useTvScroll() {
  const scrollViewRef = useRef<ScrollView>(null);
  const [sidebarFocusTarget, setSidebarFocusTarget] = useState<number | null>(null);
  const currentYOffset = useRef<number>(0);

  const handleSectionFocus = useCallback((targetNode: any, isHero: boolean = false) => {
    if (!scrollViewRef.current) return;

    if (isHero) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
      currentYOffset.current = 0;
      return;
    }

    if (!targetNode) return;

    const scrollHostNode = (scrollViewRef.current as any).getScrollableNode
      ? (scrollViewRef.current as any).getScrollableNode()
      : scrollViewRef.current;

    measureRelativeLayout(
      targetNode,
      scrollHostNode,
      ({ y, height }) => {
        // --- The Title Offset Logic ---
        // 50px approx covers your MovieRow text heading + spacing
        const TITLE_BUFFER = 50; 
        
        let targetY = 0;

        // Checking if the user is moving UP or DOWN relative to current viewport position
        if (y < currentYOffset.current) {
          // Scrolling UP: Keep the title visible by backing up the scroll targeting window
          targetY = Math.max(0, y - TITLE_BUFFER);
        } else {
          // Scrolling DOWN: Center screen presentation
          targetY = Math.max(0, y + height / 2 - SCREEN_HEIGHT / 1.8);
        }

        currentYOffset.current = targetY;
        scrollViewRef.current?.scrollTo({ y: targetY, animated: true });
      }
    );
  }, []);

  return {
    scrollViewRef,
    sidebarFocusTarget,
    setSidebarFocusTarget,
    handleSectionFocus,
  };
}