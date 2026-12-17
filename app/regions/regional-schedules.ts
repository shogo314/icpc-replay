export type ScheduledContest = {
  name: string;
  start: string;
  end?: string;
  note?: string;
  url?: string;
};

export function formatContestDates({ start, end, note }: ScheduledContest, includeYear = true) {
  const format = (date: string, showYear: boolean, showMonth = true) => {
    const [year, month, day] = date.split("-").map(Number);
    return `${showYear ? `${year}年` : ""}${showMonth ? `${month}月` : ""}${day}日`;
  };
  const changedYear = Boolean(end && start.slice(0, 4) !== end.slice(0, 4));
  const range = end ? `〜${format(end, changedYear, start.slice(0, 7) !== end.slice(0, 7))}` : "";
  return `${format(start, includeYear)}${range}${note ? `（${note}）` : ""}`;
}

type RegionalSchedule = {
  events: ScheduledContest[];
  source?: string;
};

export const regionalSchedules: Record<string, RegionalSchedule> = {
  "africa-arab": {
    events: [
      {
        name: "エジプト国内大会（ECPC）",
        start: "2026-08-23", note: "閉会式",
        url: "https://aast.edu/en/presidency/news-details.php?event_type_id=1&language=1&news_id=486107104&unit_id=1&view=1",
      },
      {
        name: "ヨルダン国内大会（JCPC）",
        start: "2026-09-18", end: "2026-09-19",
        url: "https://jpsociety.com/",
      },
    ],
  },
  "asia-east": {
    source: "https://icpc.pku.edu.cn/ssxx/bed2c89264fd4d90b08bc93036051186.htm",
    events: [
      { name: "西安 Regional", start: "2026-10-17", end: "2026-10-18" },
      { name: "成都 Regional", start: "2026-10-24", end: "2026-10-25" },
      { name: "武漢 Regional", start: "2026-10-31", end: "2026-11-01" },
      { name: "南京 Regional", start: "2026-11-07", end: "2026-11-08" },
      { name: "瀋陽 Regional", start: "2026-11-14", end: "2026-11-15" },
      { name: "上海 Regional", start: "2026-12-05", end: "2026-12-06" },
      { name: "南昌 Regional", start: "2026-12-19", end: "2026-12-20" },
      { name: "香港 Regional", start: "2027-01-09", end: "2027-01-10" },
    ],
  },
  "asia-pacific": {
    events: [
      {
        name: "ICPC Asia Pacific Championship（東京）",
        start: "2027-03-03",
        end: "2027-03-06",
        url: "https://cence.comp.nus.edu.sg/events.html",
      },
    ],
  },
  "asia-west": {
    events: [
      {
        name: "Peradeniya Regional（スリランカ）",
        start: "2026-12-06",
        url: "https://eng.pdn.ac.lk/blog/icpc-sri-lanka-asia-peradeniya-regional-contest-2026-27/",
      },
      {
        name: "Chennai Regional（インド）",
        start: "2026-12-10", end: "2026-12-11",
        url: "https://icpcchennai.vercel.app/important-dates",
      },
      {
        name: "Dhaka Regional（バングラデシュ）",
        start: "2026-12-18", end: "2026-12-19",
        url: "https://iubat.ac.bd/icpc/contest/contest-schedule",
      },
      {
        name: "Kanpur Regional（インド）",
        start: "2026-12-22", end: "2026-12-23",
        url: "https://www.linkedin.com/posts/iiitpune_icpc2026-iiitpune-icpc2026-activity-7491704726326136833-Hw7Q",
      },
      {
        name: "Mathura Regional（インド）",
        start: "2026-12-27", end: "2026-12-28",
        url: "https://mathuraicpc.in/dates",
      },
      {
        name: "Amritapuri Regional（インド）",
        start: "2027-01-01", end: "2027-01-02",
        url: "https://amritaicpc.in/",
      },
    ],
  },
  europe: {
    events: [
      { name: "NWERC（北西ヨーロッパ）", start: "2026-11-27", end: "2026-11-29", url: "https://2026.nwerc.eu/schedule" },
      { name: "SEERC（南東ヨーロッパ）", start: "2026-12-12", end: "2026-12-13", url: "https://seerc.euc.icpc.global/home-2026/schedule/" },
      { name: "SWERC（南西ヨーロッパ）", start: "2026-12-18", end: "2026-12-20", url: "https://swerc.eu/" },
      { name: "CERC（中央ヨーロッパ）", start: "2027-01-08", end: "2027-01-10", url: "https://cerc26.ii.uni.wroc.pl/" },
    ],
  },
  "latin-america": {
    events: [
      {
        name: "Latin America Regionals（6地区共通）",
        start: "2026-11-06", end: "2026-11-07", note: "競技は7日",
        url: "https://www.icpclatam.org/regionals/lar2026/",
      },
    ],
  },
  "north-america": {
    events: [
      { name: "Mid-Central Regional", start: "2026-10-31", url: "https://mc.na.icpc.global/" },
      { name: "Rocky Mountain Regional", start: "2026-10-31", url: "https://rm.na.icpc.global/" },
      { name: "Mid-Atlantic Regional", start: "2026-11-07", url: "https://ma.na.icpc.global/" },
      { name: "North Central Regional", start: "2026-11-07", url: "https://nc.na.icpc.global/" },
      { name: "South Central Regional", start: "2026-11-07", url: "https://sc.na.icpc.global/" },
      { name: "Southeast Regional", start: "2026-11-07", url: "https://se.na.icpc.global/" },
      { name: "Southern California Regional", start: "2026-11-07", url: "https://scl.na.icpc.global/" },
      { name: "East Central Regional", start: "2026-11-08", url: "https://ec.na.icpc.global/" },
      { name: "Greater New York Regional", start: "2026-11-08", url: "https://gny.na.icpc.global/" },
      { name: "Northeast Regional", start: "2026-11-08", url: "https://ne.na.icpc.global/" },
      { name: "Pacific Northwest Regional", start: "2026-11-14", url: "https://pnw.na.icpc.global/" },
    ],
  },
  "northern-eurasia": {
    source: "https://nerc.icpc.global/subregions/index.html",
    events: [
      { name: "Central Russia Regional", start: "2026-10-31" },
      { name: "Kyrgyzstan Regional", start: "2026-10-31" },
      { name: "Moscow Regional", start: "2026-11-07" },
      { name: "Azerbaijan Regional", start: "2026-11-08" },
      { name: "Uzbekistan Regional", start: "2026-11-08" },
      { name: "Southern and Volga Russia Regional", start: "2026-11-10" },
      { name: "Armenia Regional", start: "2026-11-14" },
      { name: "Belarus Regional", start: "2026-11-14" },
      { name: "Georgia Regional", start: "2026-11-14" },
      { name: "Kazakhstan Regional", start: "2026-11-14" },
      { name: "Northwestern Russia Regional", start: "2026-11-14" },
      { name: "Tajikistan Regional", start: "2026-11-14" },
      { name: "Taurida Regional", start: "2026-11-14" },
      { name: "Turkmenistan Regional", start: "2026-11-14" },
      { name: "Ural Regional", start: "2026-11-14" },
      { name: "East Siberian Regional", start: "2026-11-21", end: "2026-11-22" },
      { name: "West Siberian Regional", start: "2026-11-21" },
      { name: "Far Eastern Russia Regional", start: "2026-11-29" },
    ],
  },
};

export const asiaPacificRegionals = [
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
    start: "2026-11-13",
    end: "2026-11-14",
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
    start: "2026-11-28",
    end: "2026-11-30",
  },
  {
    country: "日本",
    preliminary: { name: "日本国内予選", url: "https://icpc.jp/2026/domestic/" },
    regional: { name: "Yokohama Regional", url: "https://icpc.jp/2026/regional/" },
    start: "2026-12-05",
    end: "2026-12-06",
  },
  {
    country: "ベトナム",
    preliminary: {
      name: "Vietnam National Programming Contest",
      url: "https://icpc.global/regionals/finder/vietnam-national",
    },
    regional: { name: "Danang Regional", url: "https://acm-icpc.olp.vn/schedule" },
    start: "2026-12-10",
    end: "2026-12-11",
  },
  {
    country: "台湾",
    preliminary: {
      name: "Taiwan Online Programming Contest (TOPC)",
      url: "https://www.icpc.tw/en/events/2026-topc/",
    },
    regional: { name: "Yunlin Regional", url: "https://www.icpc.tw/en/events/2026/" },
    start: "2026-12-12",
    end: "2026-12-14",
  },
];

export const southPacificRegional = {
  name: "South Pacific Independent Regional Contest",
  start: "2026-10-10",
  end: "2026-10-12",
  url: "https://sppcontests.org/icpc-2026/",
};

export const worldFinals = {
  name: "2026 ICPC World Finals Dubai",
  start: "2027-04-04",
  end: "2027-04-09",
  url: "https://worldfinals.icpc.global/2026/",
};
