import standings_2026_moscow from "../public/json/standings_2026_moscow.json";
import standings_2026_seerc from "../public/json/standings_2026_seerc.json";
import standings_2026_nef from "../public/json/standings_2026_nef.json";
import standings_2026_yunlin from "../public/json/standings_2026_yunlin.json";
import standings_2026_shanghai from "../public/json/standings_2026_shanghai.json";
import standings_2026_danang from "../public/json/standings_2026_danang.json";
import { regions } from "./regions/regions";
import standings_2026_yokohama from "../public/json/standings_2026_yokohama.json";
import standings_2026_seoul from "../public/json/standings_2026_seoul.json";
import standings_2026_north_central from "../public/json/standings_2026_north_central.json";
import standings_2026_east_central from "../public/json/standings_2026_east_central.json";
import standings_2026_greater_new_york from "../public/json/standings_2026_greater_new_york.json";
import standings_2026_northeast from "../public/json/standings_2026_northeast.json";
import standings_2026_pacific_northwest_d1 from "../public/json/standings_2026_pacific_northwest_d1.json";
import standings_2026_pacific_northwest_d2 from "../public/json/standings_2026_pacific_northwest_d2.json";
import standings_2026_south_pacific from "../public/json/standings_2026_south_pacific.json";
import standings_2026_latin_america from "../public/json/standings_2026_latin_america.json";
import standings_2026_brazil_first_phase from "../public/json/standings_2026_brazil_first_phase.json";
import standings_2026_uzbekistan from "../public/json/standings_2026_uzbekistan.json";
import standings_2026_xian from "../public/json/standings_2026_xian.json";
import standings_2026_chengdu from "../public/json/standings_2026_chengdu.json";
import standings_2026_wuhan from "../public/json/standings_2026_wuhan.json";
import standings_2026_nanjing from "../public/json/standings_2026_nanjing.json";
import standings_2026_shenyang from "../public/json/standings_2026_shenyang.json";
import standings_2022_yokohama from "../public/json/standings_2022_yokohama.json";
import standings_2023_domestic from "../public/json/standings_2023_domestic.json";
import standings_2023_seoul from "../public/json/standings_2023_seoul.json";
import standings_2023_jakarta from "../public/json/standings_2023_jakarta.json";
import standings_2023_yokohama from "../public/json/standings_2023_yokohama.json";
import standings_2024_asia_pacific from "../public/json/standings_2024_asia_pacific.json";
import standings_2024_world_finals from "../public/json/standings_2024_world_finals.json";
import standings_2024_domestic from "../public/json/standings_2024_domestic.json";
import standings_2024_taichung from "../public/json/standings_2024_taichung.json";
import standings_2024_seoul from "../public/json/standings_2024_seoul.json";
import standings_2024_jakarta from "../public/json/standings_2024_jakarta.json";
import standings_2024_yokohama from "../public/json/standings_2024_yokohama.json";
import standings_2025_asia_pacific from "../public/json/standings_2025_asia_pacific.json";
import standings_2025_world_finals from "../public/json/standings_2025_world_finals.json";
import standings_2025_domestic from "../public/json/standings_2025_domestic.json";
import standings_2025_bangkok from "../public/json/standings_2025_bangkok.json";
import standings_2025_taichung from "../public/json/standings_2025_taichung.json";
import standings_2025_manila from "../public/json/standings_2025_manila.json";
import standings_2025_seoul from "../public/json/standings_2025_seoul.json";
import standings_2025_jakarta from "../public/json/standings_2025_jakarta.json";
import standings_2025_yokohama from "../public/json/standings_2025_yokohama.json";
import standings_2026_asia_pacific from "../public/json/standings_2026_asia_pacific.json";
import standings_2026_domestic from "../public/json/standings_2026_domestic.json";

import standings_2026_jakarta from "../public/json/standings_2026_jakarta.json";
import standings_2026_nwerc from "../public/json/standings_2026_nwerc.json";
import standings_2026_ural from "../public/json/standings_2026_ural.json";
import standings_2026_northwestern_russia from "../public/json/standings_2026_northwestern_russia.json";
import standings_2026_kazakhstan from "../public/json/standings_2026_kazakhstan.json";
import standings_2026_belarus from "../public/json/standings_2026_belarus.json";
import standings_2026_southern_volga_russia from "../public/json/standings_2026_southern_volga_russia.json";
import standings_2026_rocky_mountain_d1 from "../public/json/standings_2026_rocky_mountain_d1.json";
import standings_2026_mid_central_d1 from "../public/json/standings_2026_mid_central_d1.json";
import standings_2026_mid_atlantic_d1 from "../public/json/standings_2026_mid_atlantic_d1.json";
import standings_2026_south_central_d1 from "../public/json/standings_2026_south_central_d1.json";
import standings_2026_southeast_d1 from "../public/json/standings_2026_southeast_d1.json";
import standings_2026_mid_atlantic_d2 from "../public/json/standings_2026_mid_atlantic_d2.json";
import standings_2026_south_central_d2 from "../public/json/standings_2026_south_central_d2.json";
import standings_2026_southeast_d2 from "../public/json/standings_2026_southeast_d2.json";

type Contest = {
    id: string;
    name: string;
    season: string;
    region: string;
    heldOn?: string;
    tieBreakOnLastSolve?: boolean;
    penaltyResolution?: number; // 合計ペナルティの比較単位（ContestData.UnitTime 単位）
};

// シーズンは予選からWorld Finalsまでの大会系列を表し、開催年とは分けて管理する。
// heldOn は競技本番の現地日付。
export const contest_data: Contest[] = [
    { id: "2026_yunlin", name: "ICPC 2026 Asia Yunlin Regional", season: "2026–2027", region: "asia-pacific", heldOn: "2026-12-13", tieBreakOnLastSolve: true },
    { id: "2026_danang", name: "ICPC 2026 Asia Danang Regional", season: "2026–2027", region: "asia-pacific", heldOn: "2026-12-11", tieBreakOnLastSolve: true },
    { id: "2026_yokohama", name: "ICPC 2026 Asia Yokohama Regional", season: "2026–2027", region: "asia-pacific", heldOn: "2026-12-06", tieBreakOnLastSolve: true },
    { id: "2026_jakarta", name: "ICPC 2026 Asia Jakarta Regional", season: "2026–2027", region: "asia-pacific", heldOn: "2026-11-29", tieBreakOnLastSolve: true },
    { id: "2026_seerc", name: "ICPC 2026 Southeastern Europe Regional Contest (SEERC)", season: "2026–2027", region: "europe", heldOn: "2026-12-13", tieBreakOnLastSolve: true },
    { id: "2026_nwerc", name: "ICPC 2026 Northwestern Europe Regional Contest (NWERC)", season: "2026–2027", region: "europe", heldOn: "2026-11-29", tieBreakOnLastSolve: true },
    { id: "2026_nef", name: "ICPC 2026 Northern Eurasia Finals", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-12-13" },
    { id: "2026_ural", name: "ICPC 2026 Ural Regional", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-14", tieBreakOnLastSolve: true },
    { id: "2026_northwestern_russia", name: "ICPC 2026 Northwestern Russia Regional", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-14", tieBreakOnLastSolve: true },
    { id: "2026_kazakhstan", name: "ICPC 2026 Kazakhstan Regional", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-14", tieBreakOnLastSolve: true },
    { id: "2026_belarus", name: "ICPC 2026 Belarus Regional", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-15", tieBreakOnLastSolve: true },
    { id: "2026_southern_volga_russia", name: "ICPC 2026 Southern and Volga Russia Regional", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-10", tieBreakOnLastSolve: true },
    { id: "2026_moscow", name: "ICPC 2026 Moscow Regional Contest", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-07", penaltyResolution: 60 },
    { id: "2026_rocky_mountain_d1", name: "ICPC 2026 North America Rocky Mountain Regional (D1)", season: "2026–2027", region: "north-america", heldOn: "2026-10-31", tieBreakOnLastSolve: true },
    { id: "2026_mid_central_d1", name: "ICPC 2026 North America Mid-Central Regional (D1)", season: "2026–2027", region: "north-america", heldOn: "2026-10-31", tieBreakOnLastSolve: true },
    { id: "2026_mid_atlantic_d1", name: "ICPC 2026 North America Mid-Atlantic Regional (D1)", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_south_central_d1", name: "ICPC 2026 North America South Central Regional (D1)", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_southeast_d1", name: "ICPC 2026 North America Southeast Regional (D1)", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_mid_atlantic_d2", name: "ICPC 2026 North America Mid-Atlantic Regional (D2)", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_south_central_d2", name: "ICPC 2026 North America South Central Regional (D2)", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_southeast_d2", name: "ICPC 2026 North America Southeast Regional (D2)", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_seoul", name: "ICPC 2026 Asia Seoul Regional", season: "2026–2027", region: "asia-pacific", heldOn: "2026-11-14" },
    { id: "2026_north_central", name: "ICPC 2026 North America North Central Regional", season: "2026–2027", region: "north-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_east_central", name: "ICPC 2026 North America East Central Regional", season: "2026–2027", region: "north-america", heldOn: "2026-11-08", tieBreakOnLastSolve: true },
    { id: "2026_greater_new_york", name: "ICPC 2026 North America Greater New York Regional", season: "2026–2027", region: "north-america", heldOn: "2026-11-08", tieBreakOnLastSolve: true },
    { id: "2026_northeast", name: "ICPC 2026 North America Northeast Regional", season: "2026–2027", region: "north-america", heldOn: "2026-11-08", tieBreakOnLastSolve: true },
    { id: "2026_pacific_northwest_d1", name: "ICPC 2026 North America Pacific Northwest Regional (D1)", season: "2026–2027", region: "north-america", heldOn: "2026-11-14", tieBreakOnLastSolve: true },
    { id: "2026_pacific_northwest_d2", name: "ICPC 2026 North America Pacific Northwest Regional (D2)", season: "2026–2027", region: "north-america", heldOn: "2026-11-14", tieBreakOnLastSolve: true },
    { id: "2026_south_pacific", name: "ICPC 2026 South Pacific Independent Regional Contest", season: "2026–2027", region: "asia-pacific", heldOn: "2026-10-11", tieBreakOnLastSolve: true },
    { id: "2026_latin_america", name: "ICPC 2026 Latin America Regional Finals", season: "2026–2027", region: "latin-america", heldOn: "2026-11-07", tieBreakOnLastSolve: true },
    { id: "2026_brazil_first_phase", name: "ICPC 2026 South America Brazil First Phase", season: "2026–2027", region: "latin-america", heldOn: "2026-08-29", tieBreakOnLastSolve: true },
    { id: "2026_uzbekistan", name: "ICPC 2026 Uzbekistan Regional", season: "2026–2027", region: "northern-eurasia", heldOn: "2026-11-08", tieBreakOnLastSolve: true },
    { id: "2026_xian", name: "ICPC 2026 Asia Xi'an Regional", season: "2026–2027", region: "asia-east", heldOn: "2026-10-18", tieBreakOnLastSolve: true },
    { id: "2026_chengdu", name: "ICPC 2026 Asia Chengdu Regional", season: "2026–2027", region: "asia-east", heldOn: "2026-10-25", tieBreakOnLastSolve: true },
    { id: "2026_wuhan", name: "ICPC 2026 Asia Wuhan Regional", season: "2026–2027", region: "asia-east", heldOn: "2026-11-01", tieBreakOnLastSolve: true },
    { id: "2026_nanjing", name: "ICPC 2026 Asia Nanjing Regional", season: "2026–2027", region: "asia-east", heldOn: "2026-11-08", tieBreakOnLastSolve: true },
    { id: "2026_shanghai", name: "ICPC 2026 Asia Shanghai Regional", season: "2026–2027", region: "asia-east", heldOn: "2026-12-06", tieBreakOnLastSolve: true },
    { id: "2026_shenyang", name: "ICPC 2026 Asia Shenyang Regional", season: "2026–2027", region: "asia-east", heldOn: "2026-11-15", tieBreakOnLastSolve: true },
    { id: "2026_domestic", name: "ICPC 2026 日本 国内予選", season: "2026–2027", region: "asia-pacific", heldOn: "2026-07-03" },
    { id: "2026_asia_pacific", name: "The 2026 ICPC Asia Pacific Championship", season: "2025–2026", region: "asia-pacific", heldOn: "2026-03-08" },
    { id: "2025_manila", name: "ICPC 2025 Asia Manila Regional", season: "2025–2026", region: "asia-pacific", heldOn: "2025-12-10" },
    { id: "2025_yokohama", name: "ICPC 2025 Asia Yokohama Regional", season: "2025–2026", region: "asia-pacific", heldOn: "2025-12-07" },
    { id: "2025_jakarta", name: "ICPC 2025 Asia Jakarta Regional", season: "2025–2026", region: "asia-pacific", heldOn: "2025-11-23" },
    { id: "2025_seoul", name: "ICPC 2025 Asia Seoul Regional", season: "2025–2026", region: "asia-pacific", heldOn: "2025-11-22" },
    { id: "2025_taichung", name: "ICPC 2025 Asia Taichung Regional", season: "2025–2026", region: "asia-pacific", heldOn: "2025-11-16" },
    { id: "2025_bangkok", name: "ICPC 2025 Asia Bangkok Regional", season: "2025–2026", region: "asia-pacific", heldOn: "2025-11-02" },
    { id: "2025_domestic", name: "ICPC 2025 日本 国内予選", season: "2025–2026", region: "asia-pacific", heldOn: "2025-07-04" },
    { id: "2025_world_finals", name: "ICPC 2025 World Finals Baku", season: "2024–2025", region: "world-finals", heldOn: "2025-09-04" },
    { id: "2025_asia_pacific", name: "The 2025 ICPC Asia Pacific Championship", season: "2024–2025", region: "asia-pacific", heldOn: "2025-03-01" },
    { id: "2024_yokohama", name: "ICPC 2024 Asia Yokohama Regional", season: "2024–2025", region: "asia-pacific", heldOn: "2024-12-22" },
    { id: "2024_jakarta", name: "ICPC 2024 Asia Jakarta Regional", season: "2024–2025", region: "asia-pacific", heldOn: "2024-12-01" },
    { id: "2024_seoul", name: "ICPC 2024 Asia Seoul Regional", season: "2024–2025", region: "asia-pacific", heldOn: "2024-11-23" },
    { id: "2024_taichung", name: "ICPC 2024 Asia Taichung Regional", season: "2024–2025", region: "asia-pacific", heldOn: "2024-11-17" },
    { id: "2024_domestic", name: "ICPC 2024 日本 国内予選", season: "2024–2025", region: "asia-pacific", heldOn: "2024-07-05" },
    { id: "2024_world_finals", name: "ICPC 2024 World Finals Astana", season: "2023–2024", region: "world-finals", heldOn: "2024-09-19" },
    { id: "2024_asia_pacific", name: "The 2024 ICPC Asia Pacific Championship", season: "2023–2024", region: "asia-pacific", heldOn: "2024-03-02" },
    { id: "2023_yokohama", name: "ICPC 2023 Asia Yokohama Regional", season: "2023–2024", region: "asia-pacific", heldOn: "2023-11-26" },
    { id: "2023_jakarta", name: "ICPC 2023 Asia Jakarta Regional", season: "2023–2024", region: "asia-pacific", heldOn: "2023-12-03" },
    { id: "2023_seoul", name: "ICPC 2023 Asia Seoul Regional", season: "2023–2024", region: "asia-pacific", heldOn: "2023-11-25" },
    { id: "2023_domestic", name: "ICPC 2023 日本 国内予選", season: "2023–2024", region: "asia-pacific", heldOn: "2023-07-07" },
    { id: "2022_yokohama", name: "ICPC 2022 Asia Yokohama Regional", season: "2022–2023", region: "asia-pacific", heldOn: "2022-12-28" },
];

export const contestGroups = [...regions, { slug: "world-finals", name: "World Finals" }]
    .map(({ slug, name }) => ({
        slug,
        name,
        contests: contest_data
            .filter((contest) => contest.region === slug)
            .sort((a, b) => b.season.localeCompare(a.season) || (b.heldOn ?? "").localeCompare(a.heldOn ?? "")),
    }))
    .filter(({ contests }) => contests.length > 0);

export const json_data = {
    "2026_moscow": standings_2026_moscow,
    "2026_seerc": standings_2026_seerc,
    "2026_yunlin": standings_2026_yunlin,
    "2026_danang": standings_2026_danang,
    "2026_yokohama": standings_2026_yokohama,
    "2026_jakarta": standings_2026_jakarta,
    "2026_nwerc": standings_2026_nwerc,
    "2026_nef": standings_2026_nef,
    "2026_ural": standings_2026_ural,
    "2026_northwestern_russia": standings_2026_northwestern_russia,
    "2026_kazakhstan": standings_2026_kazakhstan,
    "2026_belarus": standings_2026_belarus,
    "2026_southern_volga_russia": standings_2026_southern_volga_russia,
    "2026_rocky_mountain_d1": standings_2026_rocky_mountain_d1,
    "2026_mid_central_d1": standings_2026_mid_central_d1,
    "2026_mid_atlantic_d1": standings_2026_mid_atlantic_d1,
    "2026_south_central_d1": standings_2026_south_central_d1,
    "2026_southeast_d1": standings_2026_southeast_d1,
    "2026_mid_atlantic_d2": standings_2026_mid_atlantic_d2,
    "2026_south_central_d2": standings_2026_south_central_d2,
    "2026_southeast_d2": standings_2026_southeast_d2,
    "2026_seoul": standings_2026_seoul,
    "2026_north_central": standings_2026_north_central,
    "2026_east_central": standings_2026_east_central,
    "2026_greater_new_york": standings_2026_greater_new_york,
    "2026_northeast": standings_2026_northeast,
    "2026_pacific_northwest_d1": standings_2026_pacific_northwest_d1,
    "2026_pacific_northwest_d2": standings_2026_pacific_northwest_d2,
    "2026_south_pacific": standings_2026_south_pacific,
    "2026_latin_america": standings_2026_latin_america,
    "2026_brazil_first_phase": standings_2026_brazil_first_phase,
    "2026_uzbekistan": standings_2026_uzbekistan,
    "2026_xian": standings_2026_xian,
    "2026_chengdu": standings_2026_chengdu,
    "2026_wuhan": standings_2026_wuhan,
    "2026_nanjing": standings_2026_nanjing,
    "2026_shanghai": standings_2026_shanghai,
    "2026_shenyang": standings_2026_shenyang,
    "2022_yokohama": standings_2022_yokohama,
    "2023_domestic": standings_2023_domestic,
    "2023_seoul": standings_2023_seoul,
    "2023_jakarta": standings_2023_jakarta,
    "2023_yokohama": standings_2023_yokohama,
    "2024_asia_pacific": standings_2024_asia_pacific,
    "2024_world_finals": standings_2024_world_finals,
    "2024_domestic": standings_2024_domestic,
    "2024_taichung": standings_2024_taichung,
    "2024_seoul": standings_2024_seoul,
    "2024_jakarta": standings_2024_jakarta,
    "2024_yokohama": standings_2024_yokohama,
    "2025_asia_pacific": standings_2025_asia_pacific,
    "2025_world_finals": standings_2025_world_finals,
    "2025_domestic": standings_2025_domestic,
    "2025_bangkok": standings_2025_bangkok,
    "2025_taichung": standings_2025_taichung,
    "2025_manila": standings_2025_manila,
    "2025_seoul": standings_2025_seoul,
    "2025_jakarta": standings_2025_jakarta,
    "2025_yokohama": standings_2025_yokohama,
    "2026_asia_pacific": standings_2026_asia_pacific,
    "2026_domestic": standings_2026_domestic,
} as {
    [key: string]: {
        ContestData: {
            UnitTime: string;
            Penalty: number;
            Duration: number;
            TaskInfo: string[];
        };
        StandingsData: {
            Rank: number;
            TotalResult: {
                Score: number;
                Penalty: number;
            };
            TeamName: string;
            University: string;
            TaskResults: {
                // なぜかエラーになる
                // [key: string]: {
                //   Elapsed: number;
                //   Score: number;
                //   Penalty: number;
                // };
                [key: string]: any;
            }
        }[];
    };
};
