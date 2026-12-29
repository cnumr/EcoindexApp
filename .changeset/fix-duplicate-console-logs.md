---
'ecoindex-app': patch
---

Fix console logs displayed twice in dev: `window.ipcRenderer.on()` now returns an unsubscribe function, the previous `off()` never removed the listener
