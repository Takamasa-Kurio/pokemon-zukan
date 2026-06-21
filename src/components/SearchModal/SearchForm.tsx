'use client';

import { useState } from 'react';
import { Button, Input, Select } from '@/components/ui';
import { REGIONS } from '@/lib/constants/regions';
import { getPokemonSpecies, searchPokemon } from '@/lib/api/pokeapi';

interface SearchFormProps {
  onSearch: (keyword: string, region: string) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [keyword, setKeyword] = useState('');
  const [region, setRegion] = useState('');

  // ============================================================
  // TODO: Task 1 - 検索ハンドラーを実装
  // ============================================================
  //
  // 現在の実装:
  // - フォーム送信時に onSearch を呼び出すだけ
  // - 実際の検索ロジックは実装されていない
  //
  // 実装要件:
  // 1. フリーワード検索: Pokemon名で検索（日本語対応）
  // 2. 地方検索: 選択した地方でフィルター
  // 3. 複合検索: 両方のフィルターを組み合わせ
  //
  // 実装ステップ:
  // 1. src/lib/api/pokeapi.ts に searchPokemon() 関数を実装
  // 2. この handleSubmit 内で searchPokemon() を呼び出す
  // 3. 検索結果を親コンポーネントに渡す
  //
  // ヒント:
  // - 世代IDは地方に対応: カントー=1, ジョウト=2...
  // - 日本語名は getPokemonSpecies() で取得できる
  // - Promise.all() で並列にAPI呼び出しすると高速化できる
  //
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(keyword, region);
    const results = searchPokemon(keyword, Number(region));
  };

  const regionOptions = [
    { value: '', label: 'すべての地方' },
    ...REGIONS.map((r) => ({
      value: String(r.id),
      label: `${r.japaneseName} (${r.name})`,
    })),
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Pokemon名で検索"
        placeholder="例: フシギダネ、ピカチュウ"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <Select
        label="地方で絞り込み"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        options={regionOptions}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={isLoading}
      >
        {isLoading ? '検索中...' : '検索する'}
      </Button>
    </form>
  );
}
