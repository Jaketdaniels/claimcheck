export class RingBuffer {
  constructor(capacity) {
    this.capacity = capacity;
    this.buf = [];
    this.idx = 0;
  }
  push(item) {
    this.buf[this.idx] = item;
    this.idx = (this.idx + 1) % this.capacity;
  }
  toArray() {
    return this.buf.slice();
  }
}
