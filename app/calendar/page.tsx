import type { Metadata } from "next";
import Header from "../header";
import Footer from "../footer";
import { getRegionGuideHref, regions } from "../regions/regions";
import {
  asiaPacificRegionals,
  regionalSchedules,
  southPacificRegional,
  worldFinals,
} from "../regions/regional-schedules";
import Calendar, { type CalendarContest } from "./calendar";

export const metadata: Metadata = {
  title: "ICPCカレンダー | ICPC Replay",
  description: "ICPCのリージョナル、国内予選、地域選手権、World Finalsの日程を月別・地域別に確認できます。",
};

const contests: CalendarContest[] = regions.flatMap((region) => {
  const schedule = regionalSchedules[region.slug];
  const events = schedule?.events ?? [];
  const championship = region.guide?.championship;
  return [
    ...events.map((event) => ({
      ...event,
      url: event.url ?? schedule.source ?? region.official,
      region: region.slug,
    })),
    ...(championship?.start ? [{
      name: championship.name,
      start: championship.start,
      end: championship.end,
      url: championship.url,
      region: region.slug,
    }] : []),
  ];
});

contests.push(
  ...asiaPacificRegionals.map(({ regional, start, end }) => ({
    ...regional,
    start,
    end,
    region: "asia-pacific",
  })),
  { ...southPacificRegional, region: "asia-pacific" },
  {
    name: "日本国内予選",
    start: "2026-07-03",
    url: "https://icpc.jp/2026/domestic/",
    region: "asia-pacific",
  },
  { ...worldFinals, region: "world-finals" },
);

contests.sort((a, b) => a.start.localeCompare(b.start) || a.name.localeCompare(b.name, "ja"));

const groups = [
  ...regions.map((region) => ({
    id: region.slug,
    name: region.name,
    href: getRegionGuideHref(region),
  })),
  { id: "world-finals", name: "World Finals", href: "/regions#world-finals" },
];

export default function CalendarPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">ICPCカレンダー</h1>
        <p className="mt-3 text-gray-600">
          2026–2027シーズンの大会を、主催者が案内する現地の開催期間で表示します。開催期間には、日程に含まれる受付・練習・式典なども反映します。
        </p>
        <Calendar contests={contests} groups={groups} />
      </main>
      <Footer />
    </>
  );
}
