import type { Metadata } from "next";
import Link from "next/link";
import Header from "../header";
import Footer from "../footer";

export const metadata: Metadata = {
  title: "ICPC Asia Pacific | ICPC Replay",
  description: "ICPC Asia Pacificの大会の流れと、各国・地域の国内大会、リージョナルを紹介します。",
};

const regionals = [
  {
    country: "韓国",
    preliminary: {
      name: "Korea National First Round",
      url: "https://icpckorea.org/2026-seoul/2026-preliminary/",
    },
    regional: {
      name: "Seoul Regional",
      url: "https://icpc.global/regionals/finder/Seoul-2027",
    },
    dates: "11月13日〜14日",
  },
  {
    country: "インドネシア",
    preliminary: {
      name: "Indonesia National Contest",
      url: "https://registration.nerc.icpc.global/regionals/finder/Jakarta-National-2027",
    },
    regional: {
      name: "Jakarta Regional",
      url: "https://icpc-idn.github.io/web-icpc/2026/regional/registration/",
    },
    dates: "11月28日〜30日",
  },
  {
    country: "日本",
    preliminary: { name: "日本国内予選", url: "https://icpc.jp/2026/domestic/" },
    regional: { name: "Yokohama Regional", url: "https://icpc.jp/2026/regional/" },
    dates: "12月5日〜6日",
  },
  {
    country: "ベトナム",
    preliminary: {
      name: "Vietnam National Programming Contest",
      url: "https://icpc.global/regionals/finder/vietnam-national",
    },
    regional: { name: "Danang Regional", url: "https://acm-icpc.olp.vn/schedule" },
    dates: "12月10日〜11日",
  },
  {
    country: "台湾",
    preliminary: {
      name: "Taiwan Online Programming Contest (TOPC)",
      url: "https://www.icpc.tw/en/events/2026-topc/",
    },
    regional: { name: "Yunlin Regional", url: "https://www.icpc.tw/en/events/2026/" },
    dates: "12月12日〜14日",
  },
];

const regionalGuide = "https://apac.icpc.global/regionals/";

export default function AsiaPacificPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:py-12">
        <section aria-labelledby="asia-pacific-heading">
          <Link href="/regions" className="mb-3 inline-block text-sm underline">
            大会ガイドに戻る
          </Link>
          <h1 id="asia-pacific-heading" className="text-3xl font-bold text-gray-800 sm:text-4xl">
            ICPC Asia Pacific
          </h1>
          <p className="mt-4">
            Asia Pacificは、ICPC（国際大学対抗プログラミングコンテスト）のうち、日本や韓国、台湾、東南アジア、南太平洋の大学が参加する地域です。
          </p>
          <p className="mt-3">
            開催国・地域のチームは、国内予選がある場合はそれを経てリージョナル（地域大会）に進みます。
            リージョナルでは国外チームも受け入れ、成績に応じてAsia Pacific Championshipへの招待やWorld Finalsへの出場枠が決まります。
          </p>
          <p className="mt-3">
            <a href="https://icpc.jp/apac/2026-27/rulenew/" className="underline">
              Asia Pacific公式ルール
            </a>
          </p>
        </section>

        <section aria-labelledby="regionals-heading">
          <h2 id="regionals-heading" className="text-2xl font-semibold text-gray-800">
            2026–2027シーズンの大会
          </h2>
          <p className="mt-3 mb-4">
            公式の参加案内には今シーズンのリージョナルが5会場掲載されており、2027年のAsia Pacific Championshipは東京で開催予定です。
            表の日付は2026年のリージョナルの開催期間です。
          </p>
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <table aria-labelledby="regionals-heading" className="w-full table-fixed border-collapse text-left text-sm sm:table-auto sm:text-base">
              <thead className="bg-gray-100 text-gray-800">
                <tr>
                  <th scope="col" className="w-1/4 px-2 py-3 sm:w-1/5 sm:px-4">国・地域</th>
                  <th scope="col" className="w-2/5 px-2 py-3 sm:px-4">国内大会</th>
                  <th scope="col" className="px-2 py-3 sm:px-4">リージョナル</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {regionals.map(({ country, preliminary, regional, dates }) => (
                  <tr key={country} className="align-top">
                    <th scope="row" className="px-2 py-3 font-medium sm:px-4">{country}</th>
                    <td className="px-2 py-3 [overflow-wrap:anywhere] sm:px-4">
                      <a href={preliminary.url} className="underline">{preliminary.name}</a>
                    </td>
                    <td className="px-2 py-3 sm:px-4">
                      <a href={regional.url} className="underline">{regional.name}</a>
                      <span className="mt-1 block text-sm text-gray-600">{dates}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            自国・地域に開催会場がない場合は、他の国・地域のリージョナルに申し込めます。
            会場ごとの参加条件は、<a href={regionalGuide} className="underline">ICPC Asia Pacificの参加案内</a>で所属大学の所在地を選ぶと確認できます。
          </p>
          <p className="mt-3">
            開催地はシーズンによって変わります。2025–2026シーズンにはタイのバンコクとフィリピンのマニラでも開催されました。
            <a href="https://registration.nerc.icpc.global/regionals/finder/APSEP-2026" className="underline">2025–2026シーズンの大会一覧</a>
          </p>
          <p className="mt-3">
            南太平洋（オーストラリア、ニュージーランドなど）には、独自のリージョナルである<a href="https://sppcontests.org/icpc-2026/" className="underline">South Pacific Independent Regional Contest</a>があります。
            2026年は10月10日〜12日にシドニーで開催されました。
            World Finalsの出場チームはこの大会で選ばれ、上位2チームはAsia Pacific Championshipにも招待されます。
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
