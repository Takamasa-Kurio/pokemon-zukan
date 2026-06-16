# Pokemon図鑑アプリ

プログラミング学習用のPokemon図鑑Webアプリケーションです。

## 技術スタック

- [Next.js 16](https://nextjs.org/) - React フレームワーク
- [TypeScript](https://www.typescriptlang.org/) - 型付きJavaScript
- [Tailwind CSS](https://tailwindcss.com/) - CSSフレームワーク
- [PokeAPI](https://pokeapi.co/) - Pokemon データ API

## セットアップ

### 必要な環境

- Node.js 18.0 以上
- npm（Node.js に付属）

### 重要: プロジェクトのパスについて

**プロジェクトフォルダのパスには英数字のみを使用してください。**

Next.js 16のTurbopackは日本語などの非ASCII文字を含むパスでビルドエラーが発生します。

```bash
# 良い例
/Users/username/projects/pokemon-zukan

# 悪い例（ビルドエラーになる可能性あり）
/Users/username/個人開発/pokemon-zukan
```

### インストール

```bash
# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

### その他のコマンド

```bash
# 本番ビルド
npm run build

# Lintチェック
npm run lint
```

---

## 課題について

このアプリには未実装の機能があります。以下の課題に取り組んでください。

### Task 1: 検索ロジックの実装

**ファイル:** `src/components/SearchModal/SearchForm.tsx`

検索フォームのロジックを実装してください。

**要件:**
- フリーワード検索（Pokemon名で検索）
- 地方で絞り込み（カントー、ジョウト等）
- 両方を組み合わせた複合検索

**ヒント:**
- `src/lib/api/pokeapi.ts` に検索用の関数を追加
- 日本語名は `getPokemonSpecies()` で取得可能
- 地方ID と 世代ID は対応している（カントー = 1）

### Task 2: 検索結果の表示

**ファイル:** `src/components/SearchModal/SearchResults.tsx`

検索結果を表示するコンポーネントを実装してください。

**要件:**
- ローディング中の表示
- 結果がない場合のメッセージ
- Pokemonカードをグリッド表示

**ヒント:**
- `PokemonCard` コンポーネントを再利用
- グリッドは `grid grid-cols-2 md:grid-cols-4 gap-4`

### Task 3: 詳細ページの実装

**ファイル:** `src/app/pokemon/[id]/page.tsx`

Pokemon詳細ページのコンテンツを実装してください。

**要件:**
- タイプをバッジ形式で表示（日本語化）
- ステータスをグラフ形式で表示
- 図鑑説明文（日本語）を表示

**利用可能なデータ:**
```typescript
// タイプ
pokemon.types // [{type: {name: 'grass'}}, ...]

// ステータス
pokemon.stats // [{base_stat: 45, stat: {name: 'hp'}}, ...]

// 説明文
species.flavor_text_entries // 日本語を抽出
```

### Task 4: API関数の実装

**ファイル:** `src/lib/api/pokeapi.ts`

検索に必要なAPI関数を実装してください。

**4-1: getPokemonByGeneration()**
- 世代/地方でPokemonを取得
- エンドポイント: `https://pokeapi.co/api/v2/generation/{id}`

**4-2: searchPokemon()**
- Pokemon名で検索（日本語対応）

---

## プロジェクト構成

```
src/
├── app/                    # ページコンポーネント
│   ├── layout.tsx         # 共通レイアウト
│   ├── page.tsx           # ホームページ
│   └── pokemon/[id]/      # 詳細ページ
│
├── components/            # UIコンポーネント
│   ├── Header/           # ヘッダー
│   ├── PokemonCard/      # Pokemonカード
│   ├── PokemonList/      # カード一覧
│   ├── SearchModal/      # 検索モーダル ← 課題
│   └── ui/               # 汎用UIパーツ
│
├── lib/
│   ├── api/              # API関連
│   │   ├── pokeapi.ts   # PokeAPIクライアント ← 課題
│   │   └── types.ts     # 型定義
│   └── constants/        # 定数
│
└── hooks/                # カスタムフック
```

---

## コードレビューチェックリスト

### 検索機能
- [ ] 空の検索をブロックしているか
- [ ] ローディング状態を管理しているか
- [ ] APIエラーをハンドリングしているか
- [ ] 大文字小文字を区別しない検索か

### 詳細ページ
- [ ] 日本語名を正しく抽出しているか
- [ ] タイプバッジに適切な色を設定しているか
- [ ] ステータスを視覚的に表示しているか
- [ ] 高さ・重さの単位変換は正しいか

### コード品質
- [ ] TypeScriptエラーがないか
- [ ] async/await を正しく使用しているか
- [ ] コンポーネントが適切に分割されているか
- [ ] コードがフォーマットされているか

---

## 参考リンク

- [PokeAPI ドキュメント](https://pokeapi.co/docs/v2)
- [Next.js ドキュメント](https://nextjs.org/docs)
- [Tailwind CSS ドキュメント](https://tailwindcss.com/docs)
- [TypeScript ハンドブック](https://www.typescriptlang.org/docs/handbook/)

---

## トラブルシューティング

### Q: 画像が表示されない

A: `next.config.ts` で外部画像ドメインが許可されているか確認してください。

### Q: TypeScriptエラーが出る

A: `npm run lint` でエラーを確認し、型定義を追加してください。

### Q: APIエラーが発生する

A: PokeAPI の利用制限に達している可能性があります。少し時間を置いてから再試行してください。
