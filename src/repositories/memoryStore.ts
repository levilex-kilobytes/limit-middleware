import type { FixedWindowRecord } from "../types";

export class MemoryStore {
  private store = new Map<string, FixedWindowRecord>();

  get(key: string): FixedWindowRecord | undefined {
    return this.store.get(key);
  }

  set(key: string, record: FixedWindowRecord): void {
    this.store.set(key, record);
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }
}
