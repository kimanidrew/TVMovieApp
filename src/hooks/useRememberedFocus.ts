// src/hooks/useRememberedFocus.ts

import {useCallback, useRef} from 'react';
import {findNodeHandle} from 'react-native';
import focusManager from '../utils/focusManager';

export default function useRememberedFocus(rowId: string) {
  const nodes = useRef<Map<number, any>>(new Map());

  const register = useCallback(
    (index: number) => (ref: any) => {
      if (!ref) {
        nodes.current.delete(index);
        return;
      }

      nodes.current.set(index, ref);
    },
    [],
  );

  const remember = useCallback(
    (index: number) => {
      focusManager.setRowFocus(rowId, index);
    },
    [rowId],
  );

  const getRememberedIndex = useCallback(() => {
    return focusManager.getRowFocus(rowId);
  }, [rowId]);

  const getRememberedNode = useCallback(() => {
    const index = focusManager.getRowFocus(rowId);
    const ref = nodes.current.get(index);

    if (!ref) {
      return null;
    }

    return findNodeHandle(ref);
  }, [rowId]);

  const getNodeAtIndex = useCallback((index: number) => {
    const ref = nodes.current.get(index);

    if (!ref) {
      return null;
    }

    return findNodeHandle(ref);
  }, []);

  const clear = useCallback(() => {
    focusManager.clearRow(rowId);
  }, [rowId]);

  return {
    register,
    remember,
    getRememberedIndex,
    getRememberedNode,
    getNodeAtIndex,
    clear,
  };
}