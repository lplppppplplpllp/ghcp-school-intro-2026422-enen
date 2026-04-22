# Plan: 神山まるごと高専 紹介ページ (GitHub Pages)

非公式の紹介ページ。プレーンHTML/CSS/JSで軽量に構築し、日本語/英語のi18n対応、ダークベース×自然グリーンの近未来ビジュアル、Three.js粒子＋スクロール連動アニメでリッチに見せる。mainブランチ直下をGitHub Pagesで公開。

## 全体構成

```
/ (repo root)
├── index.html              # 日本語ランディング（デフォルト）
├── en/index.html           # 英語ランディング
├── assets/
│   ├── css/
│   │   ├── base.css        # リセット・トークン(CSS変数)
│   │   ├── layout.css      # セクション共通
│   │   └── components.css  # ガラスカード・ボタン・ナビ
│   ├── js/
│   │   ├── main.js         # ナビ・スクロール連動(IntersectionObserver)
│   │   ├── i18n.js         # 言語切替 (lang param / localStorage)
│   │   ├── particles.js    # Three.js 粒子＋地形（軽量）
│   │   └── data/           # i18n辞書 ja.json / en.json
│   ├── img/                # Unsplashプレースホルダー保存 or 直接URL
│   └── icons/              # SVG
├── .nojekyll               # Pagesがunderscoreパスを無視しないように
├── CNAME (任意)
└── README.md               # 既存 (コミット取消メモ)
```

## ビジュアル方針

- ベース: ダーク (#0a0f14) → セクション毎にグラデで "森の夜明け" へ推移
- アクセント: ネオンシアン `#36e0c8` / ネオングリーン `#8cff6b`
- ガラスモーフィズム: `backdrop-filter: blur(16px)` + `rgba(255,255,255,0.06)`
- 背景: CSS conic/radialグラデ + SVGグリッド + Three.js 粒子フィールド
- タイポ: `Noto Sans JP` + `Space Grotesk` (Google Fonts)
- アニメ: IntersectionObserverでfade/translateY、CSS `prefers-reduced-motion` 尊重
- Three.js: CDN (`unpkg`) 経由、ヒーローセクションのみ配置、<1000粒子、requestAnimationFrame + pauseOnBlur

## セクション

1. **Hero** — キャッチコピー「テクノロジー×デザイン×起業家精神で、モノを作る力で、コトを起こす人を育てる」（非公式紹介である旨の小バナー付）、Three.js粒子
2. **Mission / About** — 徳島県神山町の私立高等専門学校、2023年開校、5年一貫教育
3. **Curriculum** — テクノロジー・デザイン・起業家精神の3本柱
4. **Campus** — 自然に囲まれたキャンパス、写真ギャラリー（Unsplash）
5. **Student Life / 寮** — 全寮制、共同生活
6. **Admissions** — 募集要項概要・FAQアコーディオン、公式サイト案内
7. **Access** — Google Maps埋め込み (神山町)
8. **Contact** — 公式お問い合わせへの外部リンク
9. **Footer** — 非公式である旨明記、出典、GitHubリンク

## i18n 設計

- `data-i18n="hero.title"` 属性をDOMに付与
- `assets/js/data/ja.json` `en.json` を fetch
- `?lang=en` or `/en/` パスで切替、ヘッダーに言語スイッチャー
- `<html lang>` 動的更新

## ステップ

### フェーズ1: 基盤
1. `.nojekyll` 作成 & `README.md` に公開URL追記（*parallel*）
2. `index.html` スケルトン + `assets/css/base.css` にデザイントークン
3. `assets/css/layout.css` + `components.css` でナビ・ヒーロー・ガラスカード

### フェーズ2: コンテンツ
4. 8セクションのHTMLマークアップ（日本語、プレースホルダ画像URL）
5. FAQアコーディオン（`<details>`）、Maps埋め込み iframe

### フェーズ3: インタラクション
6. `main.js` で scroll fade、ナビのactive state、モバイルメニュー
7. `particles.js` でThree.js粒子（CDN import）、reduced-motion尊重

### フェーズ4: i18n
8. `ja.json` / `en.json` 作成、`i18n.js` 実装
9. `en/index.html` 生成（同一構造、data-i18n駆動）、言語スイッチャー

### フェーズ5: デプロイ検証
10. ローカル動作確認（`python -m http.server` 等）
11. Settings > Pages で main / root を指定、公開確認

## 関連ファイル（新規）

- [index.html](index.html) — ランディング本体
- [en/index.html](en/index.html) — 英語版
- [assets/css/base.css](assets/css/base.css) — `--bg`, `--accent-cyan`, `--accent-green`, `--glass-bg` 等のCSS変数
- [assets/css/components.css](assets/css/components.css) — `.glass-card`, `.btn-neon`, `.nav`
- [assets/js/main.js](assets/js/main.js) — `IntersectionObserver` fade、ハンバーガー
- [assets/js/particles.js](assets/js/particles.js) — Three.js 粒子（ES moduleでCDN import）
- [assets/js/i18n.js](assets/js/i18n.js) — 言語辞書ローダー
- [assets/js/data/ja.json](assets/js/data/ja.json), [en.json](assets/js/data/en.json)
- [.nojekyll](.nojekyll)

## 検証

1. `python3 -m http.server 8000` でローカル表示、全セクションが表示されること
2. Lighthouse: Performance ≥ 90, Accessibility ≥ 95（DevTools）
3. モバイル幅 (375px) / タブレット (768px) / デスクトップ (1440px) でレイアウト崩れなし
4. 言語スイッチャーでja ⇔ enが全セクション切替
5. `prefers-reduced-motion: reduce` でThree.js停止、fade無効
6. GitHub Pages公開後、`https://lplppppplplpllp.github.io/ghcp-school-intro-2026422-enen/` で表示確認

## 決定事項

- **非公式明記**: ヒーロー/フッターに「本サイトは公開情報をもとに作成した非公式の紹介ページです」と記載、公式サイト（kamiyama.ac.jp）へのリンクを設置
- **プレースホルダ画像**: Unsplashの `source.unsplash.com` 直リンク or 自然・建築系の公開画像URL。後で差し替え前提
- **フォント**: Google Fonts CDN
- **Three.js**: CDN (ESM) — バンドラなし
- **スコープ外**: 実サーバー連携のお問い合わせフォーム（外部リンクのみ）、CMS連携、ニュース/ブログ動的更新

## 追加検討事項

1. **ドメイン**: カスタムドメイン使用？ → 未使用で進める（CNAMEなし）。必要なら後で追加
2. **OGP/SEO**: OGP画像はSVG自動生成 or プレースホルダを用意？ → シンプルなSVG OGPを含めることを推奨
3. **アナリティクス**: GA等を入れる？ → デフォルトで無し（プライバシー重視）。必要なら後述
