import type { Metadata } from "next";
import Link from "next/link";
import Header from "../header";
import Footer from "../footer";
import { asiaPacificRegionals, formatContestDates, southPacificRegional } from "../regions/regional-schedules";

export const metadata: Metadata = {
  title: "ICPC Asia Pacific | ICPC Replay",
  description: "ICPC Asia Pacificの大会の流れと、各国・地域の国内大会、リージョナルを紹介します。",
};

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
                {asiaPacificRegionals.map(({ country, preliminary, regional, start, end }) => (
                  <tr key={country} className="align-top">
                    <th scope="row" className="px-2 py-3 font-medium sm:px-4">{country}</th>
                    <td className="px-2 py-3 [overflow-wrap:anywhere] sm:px-4">
                      <a href={preliminary.url} className="underline">{preliminary.name}</a>
                    </td>
                    <td className="px-2 py-3 sm:px-4">
                      <a href={regional.url} className="underline">{regional.name}</a>
                      <span className="mt-1 block text-sm text-gray-600">{formatContestDates({ name: regional.name, start, end }, false)}</span>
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
            南太平洋（オーストラリア、ニュージーランドなど）には、独自のリージョナルである<a href={southPacificRegional.url} className="underline">{southPacificRegional.name}</a>があります。
            {formatContestDates(southPacificRegional)}にシドニーで開催されました。
            World Finalsの出場チームはこの大会で選ばれ、上位2チームはAsia Pacific Championshipにも招待されます。
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
