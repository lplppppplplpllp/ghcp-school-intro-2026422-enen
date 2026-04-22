---
name: github-pages-setup
description: 'GitHub Pages の構築と初期公開を進める Skill。Use when setting up GitHub Pages, choosing between branch deploy and GitHub Actions, preparing static files or Jekyll, enabling Pages, checking the published URL, or configuring a custom domain.'
argument-hint: 'リポジトリの公開方式、利用技術、公開したい内容を指定する'
---

# GitHub Pages Setup

GitHub Pages を使ってサイトを公開するためのワークフローです。既定では静的 HTML をリポジトリ直下または docs 配下から公開する流れを優先し、必要な場合だけ Jekyll や GitHub Actions ベースのビルド公開に分岐します。

## この Skill を使う場面

- GitHub Pages を新規に有効化したい
- 静的サイトをそのまま公開したい
- Jekyll やビルド済み成果物を GitHub Pages に載せたい
- ブランチ公開と GitHub Actions 公開のどちらにするべきか判断したい
- 公開 URL、公開元、カスタムドメイン設定まで一通り整理したい

## 成果物

- 公開方式を選んだ理由
- 必要なファイル配置またはビルド設定
- GitHub Pages の有効化手順
- 公開確認手順
- 必要ならカスタムドメイン設定手順

## 進め方

### 1. 前提を確認する

最初に次を確認します。

- このリポジトリで公開したいものは何か
- 既存サイトがあるか、新規作成か
- 生成済みの静的ファイルを置くのか、ビルドが必要か
- 公開元をリポジトリ直下に置けるか、docs 配下に置きたいか
- カスタムドメインが必要か

### 2. 公開方式を選ぶ

以下の分岐で決めます。特別な要件がなければ、まずは A を第一候補にします。

#### A. ブランチ公開を選ぶケース

次のどちらかに当てはまるなら、まずはブランチ公開を優先します。

- 単純な静的 HTML、CSS、JavaScript をそのまま公開できる
- リポジトリ直下または docs 配下に公開用ファイルを置ける

この場合の進め方:

1. 公開対象ファイルをリポジトリ直下または docs 配下へ配置する
2. GitHub の Pages 設定で公開ブランチとフォルダを選ぶ
3. 公開 URL を確認する

#### B. GitHub Actions 公開を選ぶケース

次のどちらかに当てはまるなら、GitHub Actions を優先します。

- ビルドしてから静的成果物を出力する必要がある
- SSG や独自ビルド手順がある
- 公開前に CI で生成物を作りたい

この場合の進め方:

1. ビルドコマンドと出力ディレクトリを確認する
2. GitHub Pages 用の Actions ワークフローを作る
3. 生成物を Pages にデプロイする
4. デプロイ完了後の公開 URL を確認する

### 3. 実装または配置を行う

公開方式に応じて次を実施します。

- ブランチ公開: index.html を含む静的ファイルを配置する
- Jekyll: 必要なら _config.yml とレイアウト構成を整える
- Actions 公開: ビルド手順、成果物出力先、デプロイ手順をワークフローに反映する

### 4. GitHub Pages を有効化する

GitHub のリポジトリ設定から Pages を開き、選んだ公開方式に合わせて設定します。

- ブランチ公開: 対象ブランチと対象フォルダを選ぶ
- Actions 公開: 対応するワークフローでデプロイする構成にする

### 5. 公開確認を行う

次を確認して完了とします。

- 公開 URL にアクセスできる
- 期待する index ページが表示される
- アセットの 404 が出ていない
- リポジトリ名配下で動く前提なら、相対パスやベースパスが正しい
- 必要なら README に公開 URL を追記している

### 6. カスタムドメインが必要なら追加設定する

カスタムドメインが必要な場合は次を実施します。

1. DNS レコードを設定する
2. CNAME を設定する
3. HTTPS 有効化を確認する

## 判断の基準

- 最短で公開したいならブランチ公開を優先する
- ビルドが必要なら GitHub Actions を使う
- Jekyll を使うなら GitHub Pages の対応範囲を先に確認する
- 将来の拡張や CI 統合を重視するなら Actions を選ぶ

## 完了チェック

- 公開方式の選定理由を説明できる
- 公開元のファイルまたはワークフローが揃っている
- GitHub Pages が有効化されている
- 公開 URL でサイトを確認できる
- カスタムドメインを使う場合は DNS と HTTPS が有効になっている

## 公式ドキュメント

- About GitHub Pages: https://docs.github.com/ja/pages/getting-started-with-github-pages/about-github-pages
- Creating a GitHub Pages site: https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Configuring a custom domain: https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site
- Setting up with Jekyll: https://docs.github.com/ja/pages/setting-up-a-github-pages-site-with-jekyll
- Pages documentation index: https://docs.github.com/ja/pages

## 依頼例

- このリポジトリを GitHub Pages で公開したい。公開方式を決めて必要なファイルを作って
- docs 配下の静的サイトを GitHub Pages で公開できる形にして
- GitHub Actions でビルドして GitHub Pages にデプロイする構成を作って
- GitHub Pages の公開 URL と動作確認手順を整理して