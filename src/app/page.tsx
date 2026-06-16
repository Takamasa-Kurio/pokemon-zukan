import { getPokemonCardDataBatch } from '@/lib/api/pokeapi';
import { PokemonList } from '@/components/PokemonList';

// 1時間ごとに再検証
export const revalidate = 3600;

export default async function HomePage() {
  // Pokemon #1-50 のIDリストを作成
  const pokemonIds = Array.from({ length: 50 }, (_, i) => i + 1);

  // 全Pokemonのカードデータを取得
  const pokemonData = await getPokemonCardDataBatch(pokemonIds);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <PokemonList pokemon={pokemonData} />
    </main>
  );
}
