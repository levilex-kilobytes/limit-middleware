import type { FixedWindowRecord, TokenBucketRecord } from "../types";

export class MemoryStore {
  private store = new Map<string, FixedWindowRecord | TokenBucketRecord>();

  get(key: string) {
    return this.store.get(key);
  }

  set(key: string, value: FixedWindowRecord | TokenBucketRecord) {
    this.store.set(key, value);
  }

  clear() {
    this.store.clear();
  }
}
