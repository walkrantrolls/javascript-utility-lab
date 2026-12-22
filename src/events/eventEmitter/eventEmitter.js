// You are free to use alternative approaches of
// instantiating the EventEmitter as long as the
// default export has the same interface.

export default class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  /**
   * @param {string} eventName
   * @param {Function} listener
   * @returns {EventEmitter}
   */
  on(eventName, listener) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    this.events.get(eventName).push(listener);
    return this;
  }

  /**
   * @param {string} eventName
   * @param {Function} listener
   * @returns {EventEmitter}
   */
  off(eventName, listener) {
    if (this.events.has(eventName)) {
      const listeners = this.events.get(eventName);
      const listenerIndex = listeners.lastIndexOf(listener);

      if (listenerIndex !== -1) {
        listeners.splice(listenerIndex, 1);
      }

      if (listeners.length === 0) {
        this.events.delete(eventName);
      }
    }

    return this;
  }

  /**
   * @param {string} eventName
   * @param  {...any} args
   * @returns {boolean}
   */
  emit(eventName, ...args) {
    if (this.events.has(eventName)) {
      const listeners = this.events.get(eventName);
      if (!listeners || listeners.length === 0) {
        return false;
      }

      for (let listener of listeners) {
        listener.apply(this, args);
      }

      return true;
    }

    return false;
  }
}
