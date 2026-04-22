# ghcp-school-intro

神山まるごと高等専門学校の非公式紹介ページです。柔らかくふわっとした雰囲気の 1 ページサイトを、GitHub Pages のブランチ公開（最短構成）で配信します。

## 構成

```
index.html            # 本体（全セクション）
assets/style.css      # スタイル（ふんわりデザイン）
spec/                 # 仕様書（requirements / design / tasks）
```

## ローカル確認

ビルド不要。`index.html` をそのままブラウザで開くか、任意の静的サーバーで配信してください。

```bash
# 例: Python の簡易サーバーで確認
python3 -m http.server 8080
# → http://localhost:8080/
```

## GitHub Pages で公開する

1. `main` ブランチに変更をマージしてプッシュします。
2. GitHub 上でこのリポジトリを開き、`Settings` → `Pages` を開きます。
3. `Build and deployment` の `Source` を **Deploy from a branch** にします。
4. `Branch` を `main`、フォルダを `/ (root)` に指定して `Save`。
5. 数十秒〜数分後、公開 URL（例：`https://<owner>.github.io/ghcp-school-intro-2026422-enen/`）にアクセスして表示を確認します。

## 注意事項

このページは非公式の紹介コンテンツです。最新かつ正式な情報は [公式サイト](https://kamiyama.ac.jp/) をご確認ください。