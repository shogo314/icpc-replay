import type { Metadata } from "next";
import Link from "next/link";
import Header from "../header";
import Footer from "../footer";
import { worldFinals } from "./regional-schedules";
import { getRegionGuideHref, regions } from "./regions";

export const metadata: Metadata = {
  title: "ICPC大会ガイド | ICPC Replay",
  description: "ICPC World Finalsの開催情報・順位推移と、全8地域の予選・リージョナルを紹介します。",
};

const pastFinals = [
  {
    contest: "2025_world_finals",
    name: "2025 バクー",
    champion: "St. Petersburg State University",
    official: "https://news.icpc.global/wf2025/",
  },
  {
    contest: "2024_world_finals",
    name: "2024 アスタナ",
    champion: "Peking University",
    official: "https://news.icpc.global/wf2024/",
  },
];

export default function RegionsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:py-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">
            ICPC大会ガイド
          </h1>
          <p className="mt-4">
            ICPC（国際大学対抗プログラミングコンテスト）は、世界を8つの地域に分けて大会を行います。
            国内予選や地区予選がある地域では、そこからリージョナル（地域大会）に進みます。
            リージョナルや地域選手権の成績をもとに、各地域のルールに従ってWorld Finalsへの出場チームが決まります。
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <li><Link href="/calendar" className="underline">ICPCカレンダー</Link></li>
            <li><a href="#world-finals" className="underline">World Finals</a></li>
            <li><a href="#regional-contests" className="underline">8地域の大会</a></li>
            <li>
              <a href="https://icpc.global/regionals/finder" className="underline">ICPC公式大会検索</a>
            </li>
            <li>
              <a href="https://icpc.global/regionals/rules" className="underline">ICPC公式ルール</a>
            </li>
          </ul>
        </div>

        <section id="world-finals" aria-labelledby="world-finals-heading">
          <h2 id="world-finals-heading" className="text-2xl font-semibold text-gray-800">
            World Finals（世界大会）
          </h2>
          <p className="mt-2">
            各地域から選ばれた大学チームが世界一を競う、ICPCの最終大会です。1チーム3人で5時間、解いた問題数とペナルティで順位を競います。
          </p>

          <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4">
            <h3 className="text-lg font-semibold text-gray-800">
              {worldFinals.name}
            </h3>
            <p className="mt-1">
              第50回大会は、<time dateTime={worldFinals.start}>2027年4月4日</time>〜<time dateTime={worldFinals.end}>9日</time>に
              アラブ首長国連邦のドバイで開催予定です。
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <a href={worldFinals.url} className="underline">
                ドバイ大会公式サイト
              </a>
              <a href="https://worldfinals.icpc.global/2026/about/" className="underline">
                世界大会の競技ルール
              </a>
            </div>
          </div>

          <h3 className="mt-5 text-lg font-semibold text-gray-800">過去大会の順位推移</h3>
          <ul className="mt-2 grid gap-4 sm:grid-cols-2">
            {pastFinals.map(({ contest, name, champion, official }) => (
              <li key={contest} className="rounded-lg border border-gray-200 bg-white p-4">
                <h4 className="font-semibold text-gray-800">{name}</h4>
                <p className="mt-1">優勝は{champion}。</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <Link
                    href={{ pathname: "/chart", query: { contest, team: champion } }}
                    className="underline"
                    aria-label={`${name}の優勝チームの順位推移を見る`}
                  >
                    順位推移を見る
                  </Link>
                  <a href={official} className="underline" aria-label={`${name}の公式結果`}>
                    公式結果
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="regional-contests" aria-labelledby="regions-heading">
          <h2 id="regions-heading" className="text-2xl font-semibold text-gray-800">
            8地域の大会
          </h2>
          <p className="mt-2">各地域のガイドで2026–2027シーズンの主な大会日程と出場経路を確認できます。</p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {regions.map((region) => (
              <li key={region.slug} className="flex flex-col rounded-lg border border-gray-200 bg-white p-4">
                <h3 className="text-lg font-semibold text-gray-800">{region.name}</h3>
                <p className="mt-2 flex-1">{region.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <Link href={getRegionGuideHref(region)} className="underline">
                    {`${region.name}の大会ガイド`}
                  </Link>
                  <a href={region.official} className="underline" aria-label={`${region.name}の公式大会情報`}>
                    公式大会情報
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
