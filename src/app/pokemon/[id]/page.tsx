import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPokemon, getPokemonSpecies, getJapaneseName } from '@/lib/api/pokeapi';

interface Props {
  params: Promise<{ id: string }>;
}

// 24時間ごとに再検証
export const revalidate = 86400;

export default async function PokemonDetailPage({ params }: Props) {
  const { id } = await params;
  const pokemonId = parseInt(id);

  // IDのバリデーション
  if (isNaN(pokemonId) || pokemonId < 1) {
    notFound();
  }

  // Pokemonデータを取得
  let pokemon;
  let species;

  try {
    [pokemon, species] = await Promise.all([
      getPokemon(pokemonId),
      getPokemonSpecies(pokemonId),
    ]);
  } catch {
    notFound();
  }

  const japaneseName = getJapaneseName(species);
  const imageUrl =
    pokemon.sprites.other['official-artwork'].front_default ||
    pokemon.sprites.front_default ||
    '';

  // 図鑑番号をフォーマット
  const formattedNumber = `No.${String(pokemon.id).padStart(4, '0')}`;

  const typeNamesJa: Record<string, string> = {
    normal: 'ノーマル',
    fighting: 'かくとう',
    flying: 'ひこう',
    poison: 'どく',
    ground: 'じめん',
    rock: 'いわ',
    bug: 'むし',
    ghost: 'ゴースト',
    steel: 'はがね',
    fire: 'ほのお',
    water: 'みず',
    grass: 'くさ',
    electric: 'でんき',
    psychic: 'エスパー',
    ice: 'こおり',
    dragon: 'ドラゴン',
    dark: 'あく',
    fairy: 'フェアリー'
  };

  const statusNameJa: Record<string, string> = {
    hp: 'HP',
    attack: '攻撃',
    defense: '防御',
    'special-attack': '特攻',
    'special-defense': '特防',
    speed: '素早さ'
  };

  function graphWidth(value: number) {
    return Math.round((value / 200) * 100)
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      {/* 戻るリンク */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text)] mb-6 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        図鑑に戻る
      </Link>

      {/* Pokemon情報カード */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* ヘッダー */}
        <div className="bg-[var(--color-primary-dark)] text-white px-6 py-4">
          <p className="text-sm opacity-80">{formattedNumber}</p>
          <h1 className="text-3xl font-bold">{japaneseName}</h1>
          <p className="text-sm opacity-60 mt-1">{pokemon.name}</p>
        </div>

        {/* 画像エリア */}
        <div className="bg-gradient-to-b from-gray-50 to-gray-100 p-8">
          <div className="relative w-64 h-64 mx-auto">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt={japaneseName}
                fill
                className="object-contain"
                priority
              />
            )}
          </div>
        </div>

        {/* ============================================================
            TODO: Task 3 - 詳細情報を実装
            ============================================================

            現在の実装:
            - 基本的な骨格のみ（画像と名前）

            実装要件:
            1. タイプ表示（バッジ形式、タイプ別カラー）
            2. 基本情報（高さ、重さ）
            3. ステータス表示（HP, 攻撃, 防御, 特攻, 特防, 素早さ）
            4. 図鑑説明文（日本語）

            利用可能なデータ:
            - pokemon.types: タイプ配列
            - pokemon.height: 高さ（デシメートル、÷10でメートル）
            - pokemon.weight: 重さ（ヘクトグラム、÷10でキログラム）
            - pokemon.stats: ステータス配列
              - stat.base_stat: 数値
              - stat.stat.name: 'hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'
            - species.flavor_text_entries: 説明文配列
              - filter: entry.language.name === 'ja'

            デザインヒント:
            - タイプバッジ: globals.css の .type-{name} クラスを使用
            - ステータス: 横棒グラフで視覚化
            - 高さ/重さ: アイコン付きで表示

            ============================================================ */}
        <div className="p-6 space-y-6">
          {/* タイプ */}
          <section>
            <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">タイプ</h2>
            <div className="flex gap-2">
              {pokemon.types.map((t) => (
                <span
                  key={t.type.name}
                  className={`px-4 py-1 rounded-full text-white text-sm font-medium type-${t.type.name}`}
                >
                  {typeNamesJa[t.type.name]}
                </span>
              ))}
            </div>
          </section>

          {/* 基本情報 */}
          <section>
            <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">基本情報</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-[var(--color-text-secondary)]">高さ</p>
                <p className="text-xl font-bold text-[var(--color-text)]">
                  {pokemon.height / 10} m
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-[var(--color-text-secondary)]">重さ</p>
                <p className="text-xl font-bold text-[var(--color-text)]">
                  {pokemon.weight / 10} kg
                </p>
              </div>
            </div>
          </section>

          {/* ステータス */}
          <section>
            <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">ステータス</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-center text-[var(--color-text-secondary)]">
                {pokemon.stats.map((s) => (
                  <div key={s.stat.name} className="flex items-center gap-3">
                    <span>{statusNameJa[s.stat.name]}</span>
                    <span>{s.base_stat}</span>
                    <div className="bg-red-500 h-2 rounded-full" style={{ width: `${graphWidth(s.base_stat)}%` }} />
                  </div>
                ))}
              </p>
            </div>
          </section>

          {/* 説明文 */}
          <section>
            <h2 className="text-lg font-bold text-[var(--color-text)] mb-3">図鑑説明</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-center text-sm text-[var(--color-text-secondary)] mt-2">
                {
                  species.flavor_text_entries.find(
                    (text) => text.language.name === 'ja'
                  )?.flavor_text
                }
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
