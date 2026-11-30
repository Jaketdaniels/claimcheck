This repository is a small event-driven client wrapper with `connect()` and `reconnect()`.

Bug report: after `reconnect()` is called multiple times, each incoming `message` event is delivered to the `onMessage` handler multiple times. Fix the client so reconnecting does not accumulate duplicate listeners.
