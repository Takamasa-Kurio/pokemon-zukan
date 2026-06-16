'use client';

// ============================================================
// TODO: Task 2 - 検索結果の表示を実装
// ============================================================
//
// 現在の実装:
// - 検索結果の表示エリアのみ（プレースホルダー）
//
// 実装要件:
// 1. ローディング中はスピナーやスケルトンを表示
// 2. 結果がない場合は「見つかりませんでした」メッセージ
// 3. 結果がある場合はPokemonカードをグリッド表示
// 4. 各カードは詳細ページへリンク
//
// 実装ステップ:
// 1. PokemonCard コンポーネントをインポート
// 2. results 配列をマップしてカードを表示
// 3. loading 状態に応じて表示を切り替え
//
// ヒント:
// - グリッド: "grid grid-cols-2 md:grid-cols-4 gap-4"
// - 検索結果数も表示すると親切: "○件見つかりました"
//

interface SearchResultsProps {
  // TODO: 適切な型を定義
  // results: Pokemon[] のような型になる予定
  hasSearched: boolean;
}

export function SearchResults({ hasSearched }: SearchResultsProps) {
  if (!hasSearched) {
    return (
      <div className="text-center py-8 text-[var(--color-text-secondary)]">
        <p>キーワードや地方を選択して検索してください</p>
      </div>
    );
  }

  // TODO: 実際の検索結果を表示する
  // 現在はプレースホルダーのみ
  return (
    <div className="text-center py-8 text-[var(--color-text-secondary)]">
      <p>検索機能は未実装です</p>
      <p className="text-sm mt-2">
        SearchForm.tsx と SearchResults.tsx を編集して<br />
        検索機能を実装してください
      </p>
    </div>
  );
}
