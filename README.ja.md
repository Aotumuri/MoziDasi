# MoziDasi

入力した文章を大きな文字で表示し、表示している間は画面が消えないようにするサイトです。

[English](README.md)

## 使い方

1. 文章を入力して「表示する」を押します。
2. ページを開いたまま、手前に表示しておきます。「戻る」で文章を編集できます。

画面の消灯は [Screen Wake Lock API](https://developer.mozilla.org/docs/Web/API/Screen_Wake_Lock_API) で防ぎます。HTTPS（または `localhost`）が必要で、ページが画面に表示されている間だけ有効です。省電力モードでは拒否されることがあり、その場合は画面にそう表示します。

## セットアップ

Node.js 22 と pnpm が必要です。

```sh
git clone https://github.com/Aotumuri/MoziDasi.git
cd MoziDasi
pnpm install
pnpm dev
```

## 2回目以降の起動

```sh
pnpm dev
```

## コマンド

| コマンド       | 内容                          |
| -------------- | ----------------------------- |
| `pnpm dev`     | 開発サーバーを起動            |
| `pnpm build`   | 型チェックして `dist/` を作成 |
| `pnpm preview` | ビルドしたサイトを配信        |
| `pnpm lint`    | ESLint と Prettier の確認     |

## 公開

最初に一度だけ **Settings > Pages > Source** を **GitHub Actions** にします。以後、`main` へのプッシュで <https://aotumuri.github.io/MoziDasi/> に公開されます。
