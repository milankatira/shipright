/** Session storage that does nothing when the browser blocks it. */
export const session = {
  set(key: string, value: string): void {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Blocked storage only costs the visitor a repeated click.
    }
  },
  /** Reads a value and removes it. */
  take(key: string): string | null {
    try {
      const value = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      return value;
    } catch {
      return null;
    }
  },
};
