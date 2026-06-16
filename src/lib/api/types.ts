/**
 * PokeAPI レスポンス型定義
 *
 * 公式ドキュメント: https://pokeapi.co/docs/v2
 */

// 共通: 名前付きAPIリソース参照
export interface NamedAPIResource {
  name: string;
  url: string;
}

// Pokemon一覧レスポンス
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
}

// Pokemonスプライト（画像）
export interface PokemonSprites {
  front_default: string | null;
  back_default: string | null;
  front_shiny: string | null;
  back_shiny: string | null;
  other: {
    'official-artwork': {
      front_default: string | null;
      front_shiny: string | null;
    };
    home: {
      front_default: string | null;
      front_shiny: string | null;
    };
  };
}

// Pokemonタイプ
export interface PokemonType {
  slot: number;
  type: NamedAPIResource;
}

// Pokemonステータス
export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

// Pokemon詳細
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: PokemonSprites;
  types: PokemonType[];
  stats: PokemonStat[];
  species: NamedAPIResource;
}

// 言語付き名前
export interface PokemonName {
  name: string;
  language: NamedAPIResource;
}

// フレーバーテキスト（図鑑説明）
export interface FlavorTextEntry {
  flavor_text: string;
  language: NamedAPIResource;
  version: NamedAPIResource;
}

// 分類（〇〇ポケモン）
export interface Genus {
  genus: string;
  language: NamedAPIResource;
}

// Pokemon種族情報
export interface PokemonSpecies {
  id: number;
  name: string;
  names: PokemonName[];
  flavor_text_entries: FlavorTextEntry[];
  genera: Genus[];
  generation: NamedAPIResource;
}

// ============================================================
// TODO: 以下の型定義を完成させる
// ============================================================

/**
 * TODO: 世代（Generation）レスポンス型
 *
 * エンドポイント: GET /generation/{id}
 *
 * 含まれる情報:
 * - id: number (世代ID)
 * - name: string (世代名)
 * - main_region: NamedAPIResource (メイン地方)
 * - pokemon_species: NamedAPIResource[] (その世代のPokemon一覧)
 *
 * 参考: https://pokeapi.co/docs/v2#generations
 */
export interface GenerationResponse {
  // TODO: 型定義を追加
  id: number;
  name: string;
  main_region: NamedAPIResource;
  pokemon_species: NamedAPIResource[];
}

// ============================================================
// アプリ内で使用する統合型
// ============================================================

/**
 * アプリ内で使用するPokemonカード表示用データ
 * API からのデータを変換して使用する
 */
export interface PokemonCardData {
  id: number;
  name: string;
  japaneseName: string;
  imageUrl: string;
  types: string[];
}
