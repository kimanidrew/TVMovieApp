import { findNodeHandle } from 'react-native';

const UIManager = require('react-native/Libraries/ReactNative/UIManager');

export interface LayoutDimensions {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Measures the position of a target view node relative to a parent container node.
 */
export const measureRelativeLayout = (
  targetNode: any,
  parentScrollNode: any,
  onSuccess: (dimensions: LayoutDimensions) => void,
  onFailure?: (error: any) => void
): void => {
  const targetHandle = findNodeHandle(targetNode);
  const parentHandle = findNodeHandle(parentScrollNode);

  if (!targetHandle || !parentHandle) return;

  if (UIManager && UIManager.measureLayout) {
    UIManager.measureLayout(
      targetHandle,
      parentHandle,
      (error: any) => {
        if (onFailure) onFailure(error);
        else console.warn('Layout measurement failed:', error);
      },
      (x: number, y: number, width: number, height: number) => {
        onSuccess({ x, y, width, height });
      }
    );
  }
};