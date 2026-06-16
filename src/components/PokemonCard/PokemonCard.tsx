import Image from 'next/image';
import Link from 'next/link';
import { PokemonCardData } from '@/lib/api/types';

interface PokemonCardProps {
  pokemon: PokemonCardData;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  // 図鑑番号をフォーマット（例: 1 → No.0001）
  const formattedNumber = `No.${String(pokemon.id).padStart(4, '0')}`;

  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      className="block bg-white rounded-xl shadow-md overflow-hidden card-hover transition-all duration-200"
    >
      {/* 画像エリア */}
      <div className="relative aspect-square bg-gradient-to-b from-gray-50 to-gray-100 p-4">
        {pokemon.imageUrl ? (
          <Image
            src={pokemon.imageUrl}
            alt={pokemon.japaneseName}
            fill
            className="object-contain p-2"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            </svg>
          </div>
        )}
      </div>

      {/* 情報エリア */}
      <div className="p-3 text-center">
        <p className="text-xs text-[var(--color-text-secondary)] mb-1">
          {formattedNumber}
        </p>
        <p className="font-bold text-[var(--color-text)]">
          {pokemon.japaneseName}
        </p>
      </div>
    </Link>
  );
}
