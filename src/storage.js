(function (root) {
  "use strict";
  class SaveStorage {
    constructor(key, getStorage = () => root.localStorage) {
      this.key = key;
      this.available = true;
      try { this.storage = getStorage(); } catch (_) { this.available = false; }
    }
    fail() { this.available = false; return { status: "unavailable" }; }
    load() {
      if (!this.available) return this.fail();
      let raw;
      try { raw = this.storage.getItem(this.key); } catch (_) { return this.fail(); }
      if (raw === null) return { status: "empty" };
      try { return { status: "ok", save: JSON.parse(raw) }; }
      catch (_) { return { status: "invalid" }; }
    }
    save(snapshot) {
      if (!this.available) return this.fail();
      try { this.storage.setItem(this.key, JSON.stringify(snapshot)); return { status: "ok" }; }
      catch (_) { return this.fail(); }
    }
    clear() {
      if (!this.available) return this.fail();
      try { this.storage.removeItem(this.key); return { status: "ok" }; }
      catch (_) { return this.fail(); }
    }
  }
  const api = { SaveStorage };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.QuantumStorage = api;
})(globalThis);
