type RegionalSchedule = {
  events: { name: string; date: string; url?: string }[];
  source?: string;
};

export const regionalSchedules: Record<string, RegionalSchedule> = {
  "africa-arab": {
    events: [
      {
        name: "エジプト国内大会（ECPC）",
        date: "2026年8月23日（閉会式）",
        url: "https://aast.edu/en/presidency/news-details.php?event_type_id=1&language=1&news_id=486107104&unit_id=1&view=1",
      },
      {
        name: "ヨルダン国内大会（JCPC）",
        date: "2026年9月18日〜19日",
        url: "https://jpsociety.com/",
      },
    ],
  },
  "asia-east": {
    source: "https://icpc.pku.edu.cn/ssxx/bed2c89264fd4d90b08bc93036051186.htm",
    events: [
      { name: "西安 Regional", date: "2026年10月17日〜18日" },
      { name: "成都 Regional", date: "2026年10月24日〜25日" },
      { name: "武漢 Regional", date: "2026年10月31日〜11月1日" },
      { name: "南京 Regional", date: "2026年11月7日〜8日" },
      { name: "瀋陽 Regional", date: "2026年11月14日〜15日" },
      { name: "上海 Regional", date: "2026年12月5日〜6日" },
      { name: "南昌 Regional", date: "2026年12月19日〜20日" },
      { name: "香港 Regional", date: "2027年1月9日〜10日" },
    ],
  },
  "asia-west": {
    events: [
      {
        name: "Peradeniya Regional（スリランカ）",
        date: "2026年12月6日",
        url: "https://eng.pdn.ac.lk/blog/icpc-sri-lanka-asia-peradeniya-regional-contest-2026-27/",
      },
      {
        name: "Chennai Regional（インド）",
        date: "2026年12月10日〜11日",
        url: "https://icpcchennai.vercel.app/important-dates",
      },
      {
        name: "Dhaka Regional（バングラデシュ）",
        date: "2026年12月18日〜19日",
        url: "https://iubat.ac.bd/icpc/contest/contest-schedule",
      },
      {
        name: "Kanpur Regional（インド）",
        date: "2026年12月22日〜23日",
        url: "https://www.linkedin.com/posts/iiitpune_icpc2026-iiitpune-icpc2026-activity-7491704726326136833-Hw7Q",
      },
      {
        name: "Mathura Regional（インド）",
        date: "2026年12月27日〜28日",
        url: "https://mathuraicpc.in/dates",
      },
      {
        name: "Amritapuri Regional（インド）",
        date: "2027年1月1日〜2日",
        url: "https://amritaicpc.in/",
      },
    ],
  },
  europe: {
    events: [
      { name: "NWERC（北西ヨーロッパ）", date: "2026年11月27日〜29日", url: "https://2026.nwerc.eu/schedule" },
      { name: "SEERC（南東ヨーロッパ）", date: "2026年12月12日〜13日", url: "https://seerc.euc.icpc.global/home-2026/schedule/" },
      { name: "SWERC（南西ヨーロッパ）", date: "2026年12月18日〜20日", url: "https://swerc.eu/" },
      { name: "CERC（中央ヨーロッパ）", date: "2027年1月8日〜10日", url: "https://cerc26.ii.uni.wroc.pl/" },
    ],
  },
  "latin-america": {
    events: [
      {
        name: "Latin America Regionals（6地区共通）",
        date: "2026年11月6日〜7日（競技は7日）",
        url: "https://www.icpclatam.org/regionals/lar2026/",
      },
    ],
  },
  "north-america": {
    events: [
      { name: "Mid-Central Regional", date: "2026年10月31日", url: "https://mc.na.icpc.global/" },
      { name: "Rocky Mountain Regional", date: "2026年10月31日", url: "https://rm.na.icpc.global/" },
      { name: "Mid-Atlantic Regional", date: "2026年11月7日", url: "https://ma.na.icpc.global/" },
      { name: "North Central Regional", date: "2026年11月7日", url: "https://nc.na.icpc.global/" },
      { name: "South Central Regional", date: "2026年11月7日", url: "https://sc.na.icpc.global/" },
      { name: "Southeast Regional", date: "2026年11月7日", url: "https://se.na.icpc.global/" },
      { name: "Southern California Regional", date: "2026年11月7日", url: "https://scl.na.icpc.global/" },
      { name: "East Central Regional", date: "2026年11月8日", url: "https://ec.na.icpc.global/" },
      { name: "Greater New York Regional", date: "2026年11月8日", url: "https://gny.na.icpc.global/" },
      { name: "Northeast Regional", date: "2026年11月8日", url: "https://ne.na.icpc.global/" },
      { name: "Pacific Northwest Regional", date: "2026年11月14日", url: "https://pnw.na.icpc.global/" },
    ],
  },
  "northern-eurasia": {
    source: "https://nerc.icpc.global/subregions/index.html",
    events: [
      { name: "Central Russia Regional", date: "2026年10月31日" },
      { name: "Kyrgyzstan Regional", date: "2026年10月31日" },
      { name: "Moscow Regional", date: "2026年11月7日" },
      { name: "Azerbaijan Regional", date: "2026年11月8日" },
      { name: "Uzbekistan Regional", date: "2026年11月8日" },
      { name: "Southern and Volga Russia Regional", date: "2026年11月10日" },
      { name: "Armenia Regional", date: "2026年11月14日" },
      { name: "Belarus Regional", date: "2026年11月14日" },
      { name: "Georgia Regional", date: "2026年11月14日" },
      { name: "Kazakhstan Regional", date: "2026年11月14日" },
      { name: "Northwestern Russia Regional", date: "2026年11月14日" },
      { name: "Tajikistan Regional", date: "2026年11月14日" },
      { name: "Taurida Regional", date: "2026年11月14日" },
      { name: "Turkmenistan Regional", date: "2026年11月14日" },
      { name: "Ural Regional", date: "2026年11月14日" },
      { name: "East Siberian Regional", date: "2026年11月21日〜22日" },
      { name: "West Siberian Regional", date: "2026年11月21日" },
      { name: "Far Eastern Russia Regional", date: "2026年11月29日" },
    ],
  },
};
