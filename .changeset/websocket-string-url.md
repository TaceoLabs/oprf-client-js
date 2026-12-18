---
'@taceo/oprf-client': patch
---

Pass the WebSocket URL as a string. React Native's `WebSocket` does not accept a `URL` object, so since 0.9.2 every connection failed there with `Failed to connect`.
