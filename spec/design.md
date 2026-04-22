# design.md

## アーキテクチャ

静的サイト構成。ビルドなし。リポジトリ直下に `index.html` を置き、`assets/style.css` を読み込む。GitHub Pages のブランチ公開（`main` ブランチ / `/ (root)`）でそのまま配信する。

```
/
├── index.html           # 本体。全セクションを含む
├── assets/
│   └── style.css        # 柔らかい雰囲気のスタイル
├── spec/                # 仕様書
│   ├── requirements.md
│   ├── design.md
│   └── tasks.md
└── README.md
```

## 画面設計

単一ページ（LP）。セクション構成とアンカー ID は下表の通り。

| セクション         | id              | 内容概要                                                       |
| ------------------ | --------------- | -------------------------------------------------------------- |
| ヒーロー           | `#hero`         | キャッチコピー、学校名、CTA（概要へ／公式サイトへ）            |
| 学校概要           | `#about`        | 所在地・開校年・学科構成・5 年制などの基本情報                 |
| 特徴・強み         | `#features`     | テクノロジー × デザイン × 起業家精神 ほか 3〜6 カード          |
| カリキュラム       | `#curriculum`   | 1〜5 年のざっくりした学びの流れをタイムライン風に              |
| 学生生活           | `#life`         | 寮生活・地域との関わり・課外活動                               |
| 入試情報           | `#admissions`   | 入試の種類、注意事項、公式サイトへの誘導                       |
| アクセス           | `#access`       | 徳島県神山町所在、簡易アクセス説明、Google Maps リンク         |
| FAQ                | `#faq`          | `<details>` を使った折り畳み式 Q&A                             |
| 問い合わせ導線     | `#contact`      | 公式問い合わせページへのリンクを目立たせる                     |
| フッター           | `footer`        | コピーライト、免責、公式サイトリンク                           |

## ビジュアルデザイン

### カラーパレット

- 背景ベース: `#FFF8F3`（クリームベージュ）
- アクセント 1: `#FFD3B6`（ピーチ）
- アクセント 2: `#C7E9E3`（ミント）
- アクセント 3: `#CDE7FF`（スカイ）
- テキスト: `#3E3A3A`
- サブテキスト: `#7A6F6A`

### タイポグラフィ

- 見出し: `"Zen Maru Gothic", "Hiragino Maru Gothic ProN", system-ui, sans-serif`
- 本文: `"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", system-ui, sans-serif`
- Google Fonts から `Zen Maru Gothic` / `Zen Kaku Gothic New` を読み込む。

### 形状・エフェクト

- 角丸: 要素は `border-radius: 24px` を基準。
- 影: `box-shadow: 0 12px 30px rgba(255, 188, 155, 0.25)` のふんわり影。
- 背景: セクションごとに淡いグラデーションと円形のブロブ（`::before`/`::after` 疑似要素）を配置。
- モーション: `@media (prefers-reduced-motion: reduce)` 時は装飾アニメ停止。

### レイアウト

- 最大幅 1080px、中央寄せ、セクション間は 80px 余白（モバイル 48px）。
- グリッド: 特徴カードは `repeat(auto-fit, minmax(240px, 1fr))`。
- ヘッダーは `position: sticky; top: 0;` で半透明背景＋`backdrop-filter: blur`。

## データモデル

コンテンツは HTML に直接記述する（CMS なし）。将来的な Jekyll 化に備え、セクション単位で `<section>` ＋見出しを明示する。

## 外部依存

- Google Fonts（`Zen Maru Gothic`, `Zen Kaku Gothic New`）のみ。
- JavaScript: スムーズスクロールは CSS (`scroll-behavior: smooth`) で実現し、JS は原則使用しない。必要時のみ小さなインラインスクリプトを利用。

## エラー処理・フォールバック

| 事象                             | 対応                                                              |
| -------------------------------- | ----------------------------------------------------------------- |
| Google Fonts が読み込めない      | システム丸ゴシック系へフォールバック                              |
| 画像素材が未提供                 | CSS グラデーションと絵文字・アイコン代替で装飾                    |
| GitHub Pages のサブパス配信      | すべて相対パスで参照し、`<base>` を使わない                       |
| ユーザーがモーション抑制         | `prefers-reduced-motion` で装飾アニメをオフ                       |

## 公開設計

- 公開方式: ブランチ公開（最短構成）。
- 公開元: `main` ブランチ / `/ (root)`。
- 公開手順は `tasks.md` に記載。
- 公開 URL 例: `https://<owner>.github.io/ghcp-school-intro-2026422-enen/`

## テスト戦略

- 目視確認: デスクトップ幅（1280）、タブレット幅（768）、モバイル幅（375）。
- アクセシビリティ: ブラウザ DevTools のコントラスト／ランドマーク確認。
- リンクチェック: ヘッダー・CTA・フッターの各リンクが 404 にならないこと。
