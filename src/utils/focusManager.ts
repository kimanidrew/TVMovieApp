// src/utils/focusManager.ts

class FocusManager {
  private rowFocus = new Map<string, number>();
  private lastRow = '';
  private sidebarTarget: number | null = null;

  setRowFocus(rowId: string, index: number) {
    this.rowFocus.set(rowId, index);
    this.lastRow = rowId;
  }

  getRowFocus(rowId: string) {
    return this.rowFocus.get(rowId) ?? 0;
  }

  clearRow(rowId: string) {
    this.rowFocus.delete(rowId);
  }

  clearAll() {
    this.rowFocus.clear();
    this.lastRow = '';
    this.sidebarTarget = null;
  }

  getLastRow() {
    return this.lastRow;
  }

  setSidebarReturnTarget(node: number | null) {
    this.sidebarTarget = node;
  }

  getSidebarReturnTarget() {
    return this.sidebarTarget;
  }
}

export default new FocusManager();