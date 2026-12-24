# 構成

バックエンドのない静的な Vue サイトです。入力した文章はメモリ内にだけ持ち、どこにも送信しません。

```mermaid
classDiagram
  App --> TextEditor : 入力画面
  App --> TextScreen : 表示画面
  TextScreen --> useWakeLock : 画面を消さない
```

```mermaid
sequenceDiagram
  User->>TextEditor: 入力して「表示する」
  TextEditor->>App: show
  App->>TextScreen: マウント
  TextScreen->>Browser: wake lock を要求
  Note over TextScreen,Browser: ページが再表示されたときやタップ時に再要求
  User->>TextScreen: 「戻る」
  TextScreen->>Browser: wake lock を解放
```
