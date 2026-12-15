type ContestExample = {
  name: string;
  description: string;
  url: string;
};

type Region = {
  slug: string;
  name: string;
  description: string;
  official: string;
  guideUrl?: string;
  guide?: {
    qualification: string;
    contests: ContestExample[];
    championship: ContestExample & { start?: string; end?: string };
  };
};

export const regions: Region[] = [
  {
    slug: "africa-arab",
    name: "Africa and Arab",
    description: "エジプトやヨルダンなどの国内大会から、アフリカ・アラブ地域の選手権（ACPC）へ進みます。",
    official: "https://icpc.global/regionals/finder/Africa-Arabia-2027",
    guide: {
      qualification: "各国で国内大会が開かれ、国によっては国内大会への予選もあります。各国で選ばれたチームがACPCに集まります。",
      contests: [
        {
          name: "Egyptian Collegiate Programming Contest（ECPC）",
          description: "エジプトの国内大会です。予選と国内本戦があり、ACPCへの出場チームを選びます。",
          url: "https://aast.edu/en/centers/ric/contenttemp.php?page_id=41100066",
        },
        {
          name: "Jordanian Collegiate Programming Contest（JCPC）",
          description: "ヨルダンの国内大会です。2026年の公式一覧にはJCPCの予選も掲載されています。",
          url: "https://icpc.global/regionals/finder/Africa-Arabia-2027",
        },
      ],
      championship: {
        name: "Africa & Arab Collegiate Programming Championship（ACPC）",
        description: "アフリカ・アラブの選手権です。ACPCの成績に基づいてWorld Finalsへの出場チームが選ばれます。",
        url: "https://acpc.global/",
      },
    },
  },
  {
    slug: "asia-east",
    name: "Asia East",
    description: "中国の省別大会や、上海・瀋陽・香港などのリージョナルがあります。",
    official: "https://registration.nerc.icpc.global/regionals/finder/AEC-2027",
    guide: {
      qualification: "省別大会や招待大会が開かれ、リージョナルは複数の都市で行われます。リージョナルの成績をもとに、会場ごとの枠などに従って地域決勝への出場チームが選ばれます。",
      contests: [
        {
          name: "中国の省別大会・招待大会",
          description: "湖北省の省別大会や深圳の全国招待大会などが登録されています。",
          url: "https://registration.nerc.icpc.global/regionals/finder/Asia-East-Provincial-2027",
        },
        {
          name: "Asia Eastのリージョナル",
          description: "2026年は上海・瀋陽・香港・成都・南京・南昌・武漢・西安などが公式一覧に掲載されています。",
          url: "https://registration.nerc.icpc.global/regionals/finder/AEC-2027",
        },
      ],
      championship: {
        name: "ICPC Asia East Continent Final",
        start: "2027-01-26",
        end: "2027-01-28",
        description: "各リージョナルから選ばれたチームなどが集まるAsia Eastの決勝です。2027年1月26日〜28日に杭州で開催予定で、この決勝の成績からWorld Finalsに進むチームもあります。",
        url: "https://icpc.pku.edu.cn/ssxx/bed2c89264fd4d90b08bc93036051186.htm",
      },
    },
  },
  {
    slug: "asia-pacific",
    name: "Asia Pacific",
    description: "日本や韓国、台湾、東南アジアなどで国内大会やリージョナルが開かれます。南太平洋には独自のリージョナルがあります。",
    official: "https://apac.icpc.global/regionals/",
    guideUrl: "/asia-pacific",
  },
  {
    slug: "asia-west",
    name: "Asia West",
    description: "インドのアムリタプリやバングラデシュのダッカなどで、予選とリージョナルが開かれます。",
    official: "https://icpcwestasia.netlify.app/",
    guide: {
      qualification: "リージョナルごとに予選が行われます。地域選手権への出場枠は会場ごとに配分され、リージョナルの成績から出場チームが選ばれます。",
      contests: [
        {
          name: "Amritapuri Regional（インド）",
          description: "オンライン予選を経て、複数会場で行われるインドのリージョナルの一つです。",
          url: "https://icpc.global/regionals/finder/AMP",
        },
        {
          name: "Dhaka Regional（バングラデシュ）",
          description: "予選と現地でのリージョナルがあります。",
          url: "https://icpc.global/regionals/finder/NCPC-2027",
        },
      ],
      championship: {
        name: "ICPC Asia West Continent Championship",
        description: "インド、バングラデシュ、パキスタン、イランなどのリージョナルから選ばれたチームが競います。主催者が公開した2026年3月大会の案内では、各リージョナルの優勝チームにWorld Finalsへの直接出場枠があり、これらのチームも地域選手権に参加する規定でした。",
        url: "https://icpcwestasia.netlify.app/",
      },
    },
  },
  {
    slug: "europe",
    name: "Europe",
    description: "ドイツやポーランドなどで国内大会が開かれます。リージョナルには北西ヨーロッパのNWERCや中央ヨーロッパのCERCなどがあります。",
    official: "https://registration.nerc.icpc.global/regionals/finder/Europe",
    guide: {
      qualification: "ヨーロッパには中央のCERC、北西のNWERC、南東のSEERC、南西のSWERCという4つのリージョナルがあります。リージョナルの上位チームが地域選手権に進みます。",
      contests: [
        {
          name: "ヨーロッパの国内・地区大会",
          description: "ドイツ、ポーランド、英国・アイルランドなどの大会が公式一覧に掲載されています。",
          url: "https://registration.nerc.icpc.global/regionals/finder/Europe",
        },
        {
          name: "ヨーロッパの4つのリージョナル",
          description: "所属大学によって出場先が決まります。各リージョナルからEurope Championshipへの出場枠があります。",
          url: "https://euc.icpc.global/home-2027/rules/",
        },
      ],
      championship: {
        name: "ICPC Europe Championship（EUC）",
        start: "2027-02-12",
        end: "2027-02-14",
        description: "2027年は2月12日〜14日にオランダのアイントホーフェンで開催予定です。公開中のルール案では、4つのリージョナルにWorld Finalsへの直接出場枠があり、EUCでも追加の出場枠が決まります。",
        url: "https://euc.icpc.global/home-2027/rules/",
      },
    },
  },
  {
    slug: "latin-america",
    name: "Latin America",
    description: "メキシコやブラジルで国内の予選・決勝が開かれます。中米、カリブ海、南米にも地区ごとの大会があります。",
    official: "https://www.icpclatam.org/",
    guide: {
      qualification: "ブラジルやメキシコなどで予選が行われます。2026年のLatin America Regionalsは6地区で同時に行われ、共通の問題が出題されました。地区ごとの枠などに従って、選手権への出場チームが決まります。",
      contests: [
        {
          name: "ブラジルの国内予選",
          description: "South America Brazil First Phaseはブラジル国内の予選です。",
          url: "https://icpc.global/regionals/finder/South-America-Brazil-First-Phase-2027",
        },
        {
          name: "ICPC Latin America Regionals（LAR）",
          description: "メキシコ、中米、カリブ海、ブラジル、南米北部、南米南部の6地区で行われます。",
          url: "https://www.icpclatam.org/regionals/lar2026/",
        },
      ],
      championship: {
        name: "ICPC Latin America Championship（LAC）",
        start: "2027-07-13",
        end: "2027-07-17",
        description: "地域選手権の成績からWorld Finalsへの出場チームが選ばれます。2027年は7月13日〜17日にメキシコのモンテレイで開催予定です。",
        url: "https://www.icpclatam.org/championships/lac2027/",
      },
    },
  },
  {
    slug: "north-america",
    name: "North America",
    description: "北米共通の予選（NAQ）があり、リージョナルはPacific NorthwestやGreater New Yorkなどの地区で開かれます。",
    official: "https://na.icpc.global/",
    guide: {
      qualification: "大学は北米共通のオンライン大会NAQを学内選考や練習に使えます。リージョナルへの参加は大学や地区の手続きに従います。",
      contests: [
        {
          name: "North America Qualifier（NAQ）",
          description: "リージョナルに先立って行われるオンライン大会です。学内選考への利用は大学ごとに決まります。",
          url: "https://na.icpc.global/naq/",
        },
        {
          name: "北米のリージョナル",
          description: "Pacific Northwest、Greater New York、Mid-Centralなど、11地区で行われます。",
          url: "https://na.icpc.global/regionals/",
        },
      ],
      championship: {
        name: "ICPC North America Championship（NAC）",
        start: "2027-03-16",
        end: "2027-03-21",
        description: "リージョナルから選ばれたチームが競い、World Finalsへの出場枠が決まります。2027年は3月16日〜21日に米国ユタ州のブリガムヤング大学で開催され、北米4ディビジョンの優勝チームも決まります。",
        url: "https://nac.icpc.global/",
      },
    },
  },
  {
    slug: "northern-eurasia",
    name: "Northern Eurasia",
    description: "カザフスタンやウズベキスタン、モスクワなどで予選・リージョナルが開かれ、地域の決勝はNorthern Eurasia Finalsです。",
    official: "https://nerc.icpc.global/subregions/index.html",
    guide: {
      qualification: "中央アジア、コーカサス、ロシア各地などでリージョナルが開かれ、一部では事前予選も行われます。各リージョナルの出場枠と成績をもとに地域決勝への進出が決まります。",
      contests: [
        {
          name: "Kazakhstan Regional",
          description: "中央アジアのリージョナルの一つです。カザフスタンでは事前予選も行われます。",
          url: "https://nerc.icpc.global/subregions/kazakhstan.html",
        },
        {
          name: "Moscow Regional",
          description: "ロシアの複数のリージョナルの一つです。モスクワの事前予選を経て行われます。",
          url: "https://moscow.nerc.icpc.global/",
        },
      ],
      championship: {
        name: "Northern Eurasia Finals",
        start: "2026-12-11",
        end: "2026-12-13",
        description: "各リージョナルから選ばれたチームが集まり、上位チームがWorld Finalsに進みます。2026–2027シーズンの決勝は2026年12月11日〜13日の予定です。",
        url: "https://nerc.icpc.global/information/index.html",
      },
    },
  },
];

export function getRegionGuideHref(region: Region) {
  return region.guideUrl ?? `/regions/${region.slug}`;
}
