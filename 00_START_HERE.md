# 3D開発プロジェクト - 完全ガイド

## 📦 このパッケージについて

南国アールスタジオ株式会社の面談(3/19 17:30)に向けた、3D GIS/デジタルツイン学習プロジェクトの**完全スターターキット**です。

### 🎯 目的

- Three.jsの基礎を短期間で習得
- 実際に動く3Dデモを作成
- 「AI活用で未経験技術をキャッチアップした」というストーリー作り
- ポートフォリオとして公開可能な成果物

---

## 📁 パッケージ内容

### 1. tokyo-digital-twin/ (プロジェクト本体)

すぐに開発を始められるThree.jsプロジェクトの骨格

```
tokyo-digital-twin/
├── index.html              # メインHTML(Three.js CDN読み込み済み)
├── css/
│   └── style.css          # 完成されたスタイル
├── js/
│   └── main.js            # Three.js基本セットアップ済み
├── assets/
│   └── models/            # 3Dモデル格納用
├── .gitignore             # Git管理用
└── README.md              # プロジェクト説明
```

### 2. weekend-prep.md (週末タスクリスト)

土日にやるべきことのチェックリスト

- Three.js超入門(2-3時間)
- プロジェクト骨格作成(完了済み!)
- GitHub準備
- 技術キーワード整理

### 3. perplexity-questions.md (技術調査ガイド)

Perplexityで調べるべき質問リスト

- glTF
- 3D Tiles
- Cesium
- デジタルツイン
- 業界動向
- WebGL基礎

### 4. implementation-roadmap.md (実装計画書)

火曜・水曜の詳細な実装計画

- 時間割付きタスクリスト
- Cursor + Claude活用のプロンプト例
- 面談用トークポイント集

---

## 🚀 使い方

### Step 1: 週末(今日・明日)

#### A. 基礎学習(2-3時間)

1. `weekend-prep.md`を開く
2. Three.js公式の「Creating a scene」チュートリアルを実行
3. プロジェクトフォルダの`index.html`をブラウザで開いて動作確認

**確認ポイント**:

- 緑の平面(地形)が表示される
- 赤い三角錐(マーカー)が見える
- 画面がクリックできる(まだ機能なし)

#### B. 技術調査(1-2時間)

1. `perplexity-questions.md`を開く
2. Perplexityに質問を投げる
3. 回答をメモに整理

**目標**: 面談で「glTFって○○ですよね」と話せるレベル

#### C. GitHub準備(30分)

```bash
cd tokyo-digital-twin
git init
git add .
git commit -m "Initial commit: プロジェクト骨格作成"
git remote add origin https://github.com/YOUR_USERNAME/tokyo-digital-twin-demo.git
git push -u origin main
```

### Step 2: 月曜(3/16)

**午前**: 技術知識の最終確認

- `perplexity-questions.md`の回答を見直し
- Three.jsの重要概念を復習

**午後**: 実装準備

- `implementation-roadmap.md`を熟読
- Cursorでプロジェクトを開く
- 火曜の実装内容をイメージトレーニング

### Step 3: 火曜(3/17) - 実装Day 1

**ロードマップに従って実装**

```
午前: OrbitControls + 地形立体化
午後: 複数マーカー + 基本UI
夜: デバッグ + Git コミット
```

**Cursor + Claude活用例**:

```
プロンプト:
「Three.jsのOrbitControlsを実装してください。
カメラ操作(回転・ズーム・パン)ができるようにして、
自動回転は無効にしてください。」
```

### Step 4: 水曜(3/18) - 実装Day 2 + 公開

**午前**: クリック機能 + ビジュアル向上
**午後**: glTFモデル(時間があれば) + README完成
**夕方**: GitHub Pages公開

```bash
# GitHub Pagesの有効化
# リポジトリのSettings > Pages > Source: main branch
```

---

## 💡 重要なポイント

### 1. 完璧を目指さない

- Three.jsの全機能を理解する必要はない
- 「動くもの」を作ることが最優先
- わからない部分はClaude/Cursorに聞く

### 2. プロセスを記録する

- Gitコミットメッセージを丁寧に書く
- スクリーンショット・画面録画を撮る
- README.mdに「開発プロセス」セクションを充実させる

### 3. 面談での見せ方

```
「実はThree.jsは今回初めて触りました。
ただ、Cursor + Claude Proを活用することで、
3日間で基本を理解し、実際に動くデモを作ることができました。

GitHubで公開しているので、コードもご覧いただけます。
今後は御社で扱っているCesiumや3D Tilesにも
同じアプローチでキャッチアップしていきたいと考えています。」
```

---

## 🛠️ トラブルシューティング

### Q1: ブラウザで何も表示されない

- ブラウザのコンソール(F12)でエラー確認
- Three.js CDNが読み込まれているか確認
- ローカルサーバーで起動しているか確認(file://では動作しない場合がある)

### Q2: OrbitControlsが動かない

- OrbitControls.jsが読み込まれているか確認
- `controls.update()`をアニメーションループで呼んでいるか確認

### Q3: マーカーが見えない

- カメラの位置・向きが適切か確認
- マーカーのサイズが小さすぎないか確認
- ライトが設定されているか確認

### Q4: 時間が足りない

**最低限の完成ライン**:

- ✅ 地形表示
- ✅ マウス操作
- ✅ 1つ以上のマーカー
- ✅ GitHub公開
- ✅ README記入

これだけでも「作った」と言える。クリック機能やglTFは「今後の拡張」として説明可能。

---

## 📊 完了チェックリスト

### 週末

- [ ] Three.js基礎チュートリアル実行
- [ ] index.htmlをブラウザで確認
- [ ] Perplexityで技術調査(6項目)
- [ ] GitHub リポジトリ作成

### 月曜

- [ ] 技術知識の最終確認
- [ ] 実装ロードマップ熟読

### 火曜

- [ ] OrbitControls実装
- [ ] 地形立体化
- [ ] 複数マーカー配置
- [ ] 基本UI実装
- [ ] Git コミット

### 水曜

- [ ] クリック機能実装
- [ ] ビジュアル向上
- [ ] README完成
- [ ] GitHub Pages公開
- [ ] スクリーンショット撮影

### 面談前(木曜午前)

- [ ] デモの動作確認
- [ ] トークポイント整理
- [ ] GitHubリポジトリのURL確認

---

## 🎓 学習リソース

### 必須

- [Three.js公式 - Creating a scene](https://threejs.org/manual/en/creating-a-scene.html)
- [ICS MEDIA Three.js入門](https://ics.media/tutorial-three/)

### 参考

- [Three.js Examples](https://threejs.org/examples/)
- [glTF Sample Models](https://github.com/KhronosGroup/glTF-Sample-Models)

---

## 📞 サポート

困ったときは:

1. **Claudeに聞く**: 「[問題の説明]について教えてください」
2. **Cursorに聞く**: コード選択 > Cmd+K > 「この部分を修正してください」
3. **公式ドキュメント**: Three.js公式は初心者にも優しい

---

## 🎉 最後に

**このプロジェクトの真の目的**:

- ❌ Three.jsマスターになること
- ✅ 「未経験技術でも形にできる」自信をつけること
- ✅ AI活用スキルを実証すること
- ✅ 面談で話せるネタを作ること

完璧じゃなくていい。大事なのは**「作って、公開して、語れる」**こと。

頑張ってください! 🚀
