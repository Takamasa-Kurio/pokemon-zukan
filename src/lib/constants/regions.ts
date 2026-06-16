/**
 * 地方（リージョン）データ
 * PokeAPIの世代（generation）エンドポイントに対応
 *
 * 世代ID と 地方の対応:
 * - generation/1 = カントー (Pokemon #1-151)
 * - generation/2 = ジョウト (Pokemon #152-251)
 * - ...以下同様
 */

export interface Region {
  id: number;
  name: string;
  japaneseName: string;
  pokemonRange: { start: number; end: number };
}

export const REGIONS: Region[] = [
  { id: 1, name: 'Kanto', japaneseName: 'カントー', pokemonRange: { start: 1, end: 151 } },
  { id: 2, name: 'Johto', japaneseName: 'ジョウト', pokemonRange: { start: 152, end: 251 } },
  { id: 3, name: 'Hoenn', japaneseName: 'ホウエン', pokemonRange: { start: 252, end: 386 } },
  { id: 4, name: 'Sinnoh', japaneseName: 'シンオウ', pokemonRange: { start: 387, end: 493 } },
  { id: 5, name: 'Unova', japaneseName: 'イッシュ', pokemonRange: { start: 494, end: 649 } },
  { id: 6, name: 'Kalos', japaneseName: 'カロス', pokemonRange: { start: 650, end: 721 } },
  { id: 7, name: 'Alola', japaneseName: 'アローラ', pokemonRange: { start: 722, end: 809 } },
  { id: 8, name: 'Galar', japaneseName: 'ガラル', pokemonRange: { start: 810, end: 905 } },
  { id: 9, name: 'Paldea', japaneseName: 'パルデア', pokemonRange: { start: 906, end: 1025 } },
];
