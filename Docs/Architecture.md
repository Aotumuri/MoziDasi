# Architecture

A static Vue site with no backend. The text stays in memory and is never sent anywhere.

```mermaid
classDiagram
  App --> TextEditor : input screen
  App --> TextScreen : display screen
  TextScreen --> useWakeLock : keeps the screen on
```

```mermaid
sequenceDiagram
  User->>TextEditor: type and press Show
  TextEditor->>App: show
  App->>TextScreen: mount
  TextScreen->>Browser: request wake lock
  Note over TextScreen,Browser: requested again when the page becomes visible or is tapped
  User->>TextScreen: press Back
  TextScreen->>Browser: release wake lock
```
