import { PokemonCardData } from '@/lib/api/types';
import { PokemonCard } from '@/components/PokemonCard';

interface PokemonListProps {
  pokemon: PokemonCardData[];
}

export function PokemonList({ pokemon }: PokemonListProps) {
  if (pokemon.length === 0) {
    return (
      <div className="text-center py-12 text-[var(--color-text-secondary)]">
        <p>Pokemonが見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {pokemon.map((p) => (
        <PokemonCard key={p.id} pokemon={p} />
      ))}
    </div>
  );
}
