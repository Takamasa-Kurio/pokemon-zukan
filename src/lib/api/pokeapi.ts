/**
 * PokeAPI クライアント
 *
 * PokeAPI公式: https://pokeapi.co/
 * ドキュメント: https://pokeapi.co/docs/v2
 */

import {
  Pokemon,
  PokemonListResponse,
  PokemonSpecies,
  PokemonCardData,
  GenerationResponse,
} from './types';
import { REGIONS } from '@/lib/constants/regions';

const BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Pokemon一覧を取得
 *
 * @param limit - 取得件数（デフォルト: 50）
 * @param offset - 開始位置（デフォルト: 0）
 * @returns Pokemon一覧（名前とURLのみ）
 *
 * @example
 * const list = await getPokemonList(50, 0);
 * // list.results = [{ name: 'bulbasaur', url: '...' }, ...]
 */
export async function getPokemonList(
  limit: number = 50,
  offset: number = 0
): Promise<PokemonListResponse> {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
    { next: { revalidate: 3600 } } // 1時間キャッシュ
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon list: ${response.status}`);
  }

  return response.json();
}

/**
 * Pokemon詳細を取得
 *
 * @param idOrName - PokemonのIDまたは英語名
 * @returns Pokemon詳細データ
 *
 * @example
 * const pokemon = await getPokemon(1);
 * // または
 * const pokemon = await getPokemon('bulbasaur');
 */
export async function getPokemon(idOrName: number | string): Promise<Pokemon> {
  const response = await fetch(
    `${BASE_URL}/pokemon/${idOrName}`,
    { next: { revalidate: 86400 } } // 24時間キャッシュ
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon: ${idOrName}`);
  }

  return response.json();
}

/**
 * Pokemon種族情報を取得（日本語名、説明文など）
 *
 * @param idOrName - PokemonのIDまたは英語名
 * @returns Pokemon種族データ
 *
 * @example
 * const species = await getPokemonSpecies(1);
 * const jaName = species.names.find(n => n.language.name === 'ja')?.name;
 * // jaName = 'フシギダネ'
 */
export async function getPokemonSpecies(
  idOrName: number | string
): Promise<PokemonSpecies> {
  const response = await fetch(
    `${BASE_URL}/pokemon-species/${idOrName}`,
    { next: { revalidate: 86400 } } // 24時間キャッシュ
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon species: ${idOrName}`);
  }

  return response.json();
}

/**
 * Pokemonの日本語名を抽出
 *
 * @param species - Pokemon種族データ
 * @returns 日本語名（見つからない場合は英語名）
 */
export function getJapaneseName(species: PokemonSpecies): string {
  const jaName = species.names.find((n) => n.language.name === 'ja');
  return jaName?.name || species.name;
}

/**
 * カード表示用のPokemonデータを取得
 * Pokemon詳細と種族情報を統合して返す
 *
 * @param id - PokemonのID
 * @returns カード表示用データ
 */
export async function getPokemonCardData(id: number): Promise<PokemonCardData> {
  const [pokemon, species] = await Promise.all([
    getPokemon(id),
    getPokemonSpecies(id),
  ]);

  return {
    id: pokemon.id,
    name: pokemon.name,
    japaneseName: getJapaneseName(species),
    imageUrl:
      pokemon.sprites.other['official-artwork'].front_default ||
      pokemon.sprites.front_default ||
      '',
    types: pokemon.types.map((t) => t.type.name),
  };
}

/**
 * 複数PokemonのIDからカードデータを一括取得
 *
 * @param ids - PokemonのID配列
 * @returns カード表示用データの配列
 */
export async function getPokemonCardDataBatch(
  ids: number[]
): Promise<PokemonCardData[]> {
  const results = await Promise.all(ids.map((id) => getPokemonCardData(id)));
  return results;
}

// ============================================================
// TODO: 以下の関数を実装（未経験者向け課題）
// ============================================================

/**
 * TODO: Task 4-1 - 世代/地方でPokemonを取得
 *
 * @param generationId - 世代ID（1=カントー, 2=ジョウト, ...）
 * @returns 世代データ
 *
 * 実装ステップ:
 * 1. `${BASE_URL}/generation/${generationId}` にfetch
 * 2. レスポンスをGenerationResponseとして返す
 * 3. エラーハンドリングを追加
 *
 * 使用例:
 * const gen = await getPokemonByGeneration(1);
 * // gen.pokemon_species = カントー地方の全Pokemon
 */
export async function getPokemonByGeneration(
  generationId: number
): Promise<GenerationResponse> {
  // TODO: 実装してください
    const response = await fetch(`${BASE_URL}/generation/${generationId}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch GenerationResponse: ${generationId}`);
    }
    return response.json();
  }


/**
 * TODO: Task 4-2 - Pokemon名で検索
 *
 * @param query - 検索キーワード（日本語または英語）
 * @param regionId - 地方ID（オプション）
 * @returns マッチしたPokemonのカードデータ
 *
 *
 * 実装の考え方:
 *
 * 方法1: 全Pokemon取得してフィルタ（シンプルだが遅い）
 * 1. getPokemonList() で全Pokemon取得
 * 2. 各Pokemonの種族情報を取得して日本語名を確認
 * 3. queryにマッチするものをフィルタ
 *
 * 方法2: 地方指定時は範囲を限定（効率的）
 * 1. regionIdがあれば、その地方のPokemon範囲に限定
 * 2. REGIONS定数からpokemonRangeを取得
 * 3. 範囲内のPokemonのみを検索
 *
 * 検索ロジックのヒント:
 * - 部分一致で検索: name.includes(query)
 * - 大文字小文字を無視: query.toLowerCase()
 * - 日本語名検索には getPokemonSpecies() が必要
 */

export async function searchPokemon(
  query: string,
  regionId?: number
): Promise<PokemonCardData[]> {
  // TODO: 実装してください

  let pokemonLists = [];

  function ja2Bit (str:string) {
    return ( str.match(/^[\u30a0-\u30ff\u3040-\u309f\u3005-\u3006\u30e0-\u9fcf]+$/) )? true : false
  }

  if (regionId) {
    const gen = await getPokemonByGeneration(regionId);
    pokemonLists = gen.pokemon_species;
  } else {
    const lists = await getPokemonList(200, 0);
    pokemonLists = lists.results;
  };

  const pokemonSpeciesLists = await Promise.all(pokemonLists.map((pokemon) => getPokemonSpecies(pokemon.name)));

  const searchResults = ja2Bit(query)
    ? pokemonSpeciesLists.filter((species) => getJapaneseName(species).includes(query))
    : pokemonSpeciesLists.filter((species) => species.name.includes(query.toLocaleLowerCase()));

  const searchResultIds = searchResults.map((species) => species.id);
  return getPokemonCardDataBatch(searchResultIds);
}
