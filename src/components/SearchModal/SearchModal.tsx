'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui';
import { SearchForm } from './SearchForm';
import { SearchResults } from './SearchResults';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // ============================================================
  // TODO: 検索結果の状態管理を追加
  // ============================================================
  //
  // 追加が必要な状態:
  // const [results, setResults] = useState<Pokemon[]>([]);
  // const [error, setError] = useState<string | null>(null);
  //

  const handleSearch = async (keyword: string, region: string) => {
    console.log('検索実行:', { keyword, region });

    setIsLoading(true);
    setHasSearched(true);

    // TODO: 実際の検索処理を実装
    // 1. keyword と region を使って API を呼び出す
    // 2. 結果を results 状態に保存
    // 3. エラーがあれば error 状態に保存

    // ダミーの遅延（検索処理のシミュレーション）
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsLoading(false);
  };

  const handleClose = () => {
    setHasSearched(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Pokemon検索">
      <div className="space-y-6">
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        <div className="border-t border-[var(--color-border)] pt-4">
          <SearchResults hasSearched={hasSearched} />
        </div>
      </div>
    </Modal>
  );
}
