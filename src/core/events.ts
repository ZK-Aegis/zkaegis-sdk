import Emitter from 'tiny-emitter';
import type { EventType, SDKEvent, EventListener } from '../types';

export class EventManager {
  private emitter: Emitter;

  constructor() {
    this.emitter = new Emitter();
  }

  on(event: EventType, listener: EventListener): () => void {
    this.emitter.on(event, listener);
    return () => this.off(event, listener);
  }

  once(event: EventType, listener: EventListener): void {
    this.emitter.once(event, listener);
  }

  off(event: EventType, listener: EventListener): void {
    this.emitter.off(event, listener);
  }

  emit(event: EventType, data?: any): void {
    const sdkEvent: SDKEvent = {
      type: event,
      timestamp: Date.now(),
      data: data || {}
    };
    this.emitter.emit(event, sdkEvent);
  }

  removeAllListeners(event?: EventType): void {
    if (event) {
      this.emitter.off(event);
    } else {
      (this.emitter as any).e = {};
    }
  }
}
