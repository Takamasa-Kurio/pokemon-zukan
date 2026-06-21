'use client';


import {PokemonCard} from '@/components/PokemonCard';
import { PokemonCardData } from '@/lib/api/types';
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
  isLoading: boolean;
  results: PokemonCardData[];
}

export function SearchResults({ hasSearched, isLoading, results }: SearchResultsProps) {
  if (!hasSearched) {
    return (
      <div className="text-center py-8 text-[var(--color-text-secondary)]">
        <p>キーワードや地方を選択して検索してください</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center my-20">
        <div
          className="w-10 h-10 rounded-full border-4 border-blue-500 animate-spin"
          style={{ borderTopColor: 'transparent' }}
        />
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-8 text-[var(--color-text-secondary)]">
        <p>見つかりませんでした。</p>
      </div>
    );
  } else {
    return (
      <div>
        <p className="text-center text-[var(--color-text-secondary)]">
          {results.length}件見つかりました。
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {results.map((pokemon) => <PokemonCard  key={pokemon.id} pokemon={pokemon} />)}
        </div>
      </div>
    )
  };
}
