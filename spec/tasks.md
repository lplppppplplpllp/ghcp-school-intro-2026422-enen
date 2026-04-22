# tasks.md

## 実装タスク

- [x] T1: `spec/requirements.md`, `spec/design.md`, `spec/tasks.md` を作成
- [x] T2: リポジトリ直下に `index.html` を作成（全セクション含む）
- [x] T3: `assets/style.css` を作成（柔らかい雰囲気のスタイル）
- [x] T4: `README.md` に概要と公開手順を追記
- [x] T8: アクセシビリティ改善（スキップリンク/フォーカス可視化）と 768px 以下の単一カラム対応を実装
- [ ] T5: リモートへプッシュ（ユーザー操作）
- [ ] T6: GitHub リポジトリ設定で Pages を有効化（ユーザー操作）
- [ ] T7: 公開 URL で目視確認

## GitHub Pages 公開手順（ユーザー操作）

1. 変更を `main` ブランチへマージし、リモートへプッシュする。
2. GitHub 上で対象リポジトリを開く。
3. `Settings` → 左サイドバー `Pages` を開く。
4. `Build and deployment` の `Source` を **Deploy from a branch** に設定。
5. `Branch` を `main`、フォルダを `/ (root)` に設定して `Save`。
6. 数十秒〜数分待機すると、Pages ページ上部に公開 URL（例: `https://<owner>.github.io/ghcp-school-intro-2026422-enen/`）が表示される。
7. その URL にアクセスしてトップページが表示されることを確認する。

## 動作確認チェックリスト

- [ ] ヒーローから各セクションへのスムーズスクロールが動作する
- [ ] モバイル幅（375px）でレイアウトが崩れない
- [ ] タブレット幅（768px）でも崩れない
- [ ] 公式サイトへのリンクが新規タブで開く
- [ ] FAQ の折りたたみが動作する
- [ ] 主要な文字色と背景色でコントラストが十分ある

## 将来の拡張バックログ

- 公式画像素材の差し替え
- 英語版ページの追加
- Jekyll 化または Actions ビルドへの移行
- カスタムドメインの設定
