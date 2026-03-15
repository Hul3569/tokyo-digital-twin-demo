# 東京デジタルツイン - 3D Map Demo

## 📌 プロジェクト概要

Three.jsを使用したシンプルな3Dマップビューアーのデモです。東京周辺のランドマークを3D表示し、インタラクティブに操作できます。

**制作期間**: 2026年3月16日〜18日(3日間)  
**目的**: 3D GIS・デジタルツイン技術の学習とポートフォリオ作成

## 🎯 主な機能

- ✅ 3D地形表示
- ✅ マウスによる視点操作(回転・ズーム・パン)
- ✅ ランドマーク3Dマーカー表示
- ✅ クリックで情報表示

## 🛠️ 技術スタック

- **Three.js** (r128): 3Dグラフィックスライブラリ
- **HTML5 / CSS3**: 基本構造・スタイリング
- **Vanilla JavaScript**: ロジック実装

## 🚀 ローカル実行方法

```bash
# リポジトリをクローン
git clone https://github.com/YOUR_USERNAME/tokyo-digital-twin-demo.git

# ディレクトリに移動
cd tokyo-digital-twin-demo

# ローカルサーバーで起動(例: VS Code Live Server)
# または
python -m http.server 8000
```

ブラウザで `http://localhost:8000` を開く

## 📚 学習プロセス

### 使用ツール
- **Cursor**: AI支援エディタ
- **Claude Pro**: コード生成・デバッグ支援
- **Perplexity**: 技術調査

### 学習した内容
1. Three.jsの基本概念(Scene/Camera/Renderer/Geometry/Material)
2. OrbitControlsによるカメラ操作
3. ライティング・シャドウ設定
4. 3Dオブジェクトの配置と操作
5. glTF形式の3Dモデル読み込み(予定)

## 🗂️ ディレクトリ構成

```
tokyo-digital-twin/
├── index.html          # メインHTML
├── css/
│   └── style.css      # スタイル定義
├── js/
│   └── main.js        # Three.jsメインロジック
├── assets/
│   └── models/        # 3Dモデル格納(glTF等)
└── README.md          # このファイル
```

## 🔄 今後の拡張予定

- [ ] 実際の地形データ(標高マップ)の適用
- [ ] glTF形式の詳細建物モデル読み込み
- [ ] 複数ランドマークの追加
- [ ] カメラアニメーション(自動ツアー機能)
- [ ] 昼夜切り替え・天候表現

## 📝 参考リソース

- [Three.js公式ドキュメント](https://threejs.org/docs/)
- [ICS MEDIA Three.js入門](https://ics.media/tutorial-three/)
- [glTF仕様](https://www.khronos.org/gltf/)

## 👤 制作者

**人間** - Web業界15年 / フリーランス準備中  
主な技術: HTML/CSS/JavaScript/WordPress/AI活用開発

## 📄 ライセンス

MIT License

---

**開発環境**: Cursor + Claude Pro  
**制作背景**: 3D GIS/デジタルツイン分野への興味から、短期間でキャッチアップを実践
