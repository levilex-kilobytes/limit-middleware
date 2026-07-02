export class Mutex {
  private locked = false;

  private waiting: (() => void)[] = [];

  async lock(): Promise<void> {
    if (!this.locked) {
      this.locked = true;
      return;
    }

    return new Promise((resolve) => {
      this.waiting.push(resolve);
    });
  }

  unlock() {
    if (this.waiting.length > 0) {
      const next = this.waiting.shift();

      next?.();
    } else {
      this.locked = false;
    }
  }
}
