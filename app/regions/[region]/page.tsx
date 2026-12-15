import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../header";
import Footer from "../../footer";
import { formatContestDates, regionalSchedules } from "../regional-schedules";
import { regions } from "../regions";

type RegionPageProps = {
  params: Promise<{ region: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.filter(({ guide }) => guide).map(({ slug }) => ({ region: slug }));
}

async function getRegion(params: RegionPageProps["params"]) {
  const { region: slug } = await params;
  const region = regions.find((entry) => entry.slug === slug);
  if (!region?.guide) notFound();
  return { ...region, guide: region.guide };
}

export async function generateMetadata({ params }: RegionPageProps): Promise<Metadata> {
  const { name, description } = await getRegion(params);
  return { title: `ICPC ${name} | ICPC Replay`, description };
}

export default async function RegionPage({ params }: RegionPageProps) {
  const { slug, name, official, guide } = await getRegion(params);
  const schedule = regionalSchedules[slug];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:py-12">
        <div>
          <Link href="/regions" className="mb-3 inline-block text-sm underline">
            大会ガイドに戻る
          </Link>
          <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">ICPC {name}</h1>
        </div>

        <section aria-labelledby="regional-schedule">
          <h2 id="regional-schedule" className="text-2xl font-semibold text-gray-800">
            2026–2027シーズンの開催日程
          </h2>
          <p className="mt-2 text-gray-600">
            日付は現地時間です。複数日にわたる大会は、受付や練習を含む開催期間を掲載しています。
          </p>
          <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-white">
            <table aria-labelledby="regional-schedule" className="w-full text-left">
              <thead className="bg-gray-100 text-gray-800">
                <tr>
                  <th scope="col" className="px-3 py-2 sm:px-4">大会</th>
                  <th scope="col" className="px-3 py-2 sm:px-4">日程</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {schedule.events.map((event) => (
                  <tr key={event.name} className="align-top">
                    <th scope="row" className="px-3 py-2 font-medium sm:px-4">
                      {event.url ? <a href={event.url} className="underline">{event.name}</a> : event.name}
                    </th>
                    <td className="px-3 py-2 sm:px-4">{formatContestDates(event)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {schedule.source && (
            <a href={schedule.source} className="mt-2 inline-block underline">公式日程一覧</a>
          )}
        </section>

        <section aria-labelledby="qualifying-contests">
          <h2 id="qualifying-contests" className="text-2xl font-semibold text-gray-800">
            予選・リージョナル
          </h2>
          <p className="mt-3">{guide.qualification}</p>
          <ul className="mt-4 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
            {guide.contests.map(({ name, description, url }) => (
              <li key={name} className="p-4">
                <h3 className="font-semibold">
                  <a href={url} className="underline">{name}</a>
                </h3>
                <p className="mt-1">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="championship">
          <h2 id="championship" className="text-2xl font-semibold text-gray-800">
            地域選手権とWorld Finals
          </h2>
          <h3 className="mt-3 font-semibold">
            <a href={guide.championship.url} className="underline">
              {guide.championship.name}
            </a>
          </h3>
          <p className="mt-1">{guide.championship.description}</p>
        </section>

        <a href={official} className="inline-block underline">{name}の公式大会情報</a>
      </main>
      <Footer />
    </>
  );
}
