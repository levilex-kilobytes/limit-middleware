import  { FixedWindowRecord } from "../types/index";

export class MemoryStore {
  private store = new Map<string, FixedWindowRecord>();

  get(key: string): FixedWindowRecord | undefined {
    return this.store.get(key);
  }

  set(key: string, value: FixedWindowRecord): void {
    this.store.set(key, value);
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }
}
