"use client";
"use strict";

import { useMemo, useState } from "react";
import { contest_data, contestGroups, json_data } from "./standings_data";
import Header from "./header";
import Footer from "./footer";
import Link from "next/link";
import Select from "react-select";

function Main() {
  const [selectedContest, setSelectedContest] = useState(contest_data[0]);
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);
  const group = contestGroups.find(({ slug }) => slug === selectedContest.region)!;
  const seasons = [...new Set(group.contests.map(({ season }) => season))];

  const teamOptions = useMemo(() => (
    json_data[selectedContest.id].StandingsData
      .map((team) => team.TeamName)
      .sort()
      .map((name) => ({ value: name, label: name }))
  ), [selectedContest.id]);

  const changeContest = (contest: (typeof contest_data)[number]) => {
    setSelectedContest(contest);
    setSelectedTeams([]);
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextGroup = contestGroups.find(({ slug }) => slug === e.target.value);
    if (nextGroup) changeContest(nextGroup.contests[0]);
  };

  const handleContestChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const contest = group.contests.find(({ id }) => id === e.target.value);
    if (contest) changeContest(contest);
  };

  const handleButtonClick = () => {
    const encodedContest = encodeURIComponent(selectedContest.id);
    const teamParams = selectedTeams
      .map((team) => `team=${encodeURIComponent(team)}`)
      .join("&");
    window.location.href = `/chart?contest=${encodedContest}&${teamParams}`;
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">ICPC Replay</h1>
      <div className="space-y-6">
        <div>
          <label htmlFor="contest-region" className="block text-sm font-medium text-gray-700 mb-1">
            Select region
          </label>
          <select
            id="contest-region"
            value={group.slug}
            onChange={handleRegionChange}
            className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          >
            {contestGroups.map(({ slug, name }) => (
              <option key={slug} value={slug}>{name}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contest" className="block text-sm font-medium text-gray-700 mb-1">
            Select contest
          </label>
          <select
            id="contest"
            value={selectedContest.id}
            onChange={handleContestChange}
            className="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
          >
            {seasons.map((season) => (
              <optgroup key={season} label={`${season}シーズン`}>
                {group.contests
                  .filter((c) => c.season === season)
                  .map((contest) => (
                    <option key={contest.id} value={contest.id}>
                      {contest.name}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contest-teams" className="block text-sm font-medium text-gray-700 mb-1">
            Select team(s)
          </label>
          <Select
            key={selectedContest.id}
            isMulti
            instanceId="team-select"
            inputId="contest-teams"
            options={teamOptions}
            value={teamOptions.filter((opt) => selectedTeams.includes(opt.value))}
            onChange={(selected) => setSelectedTeams(selected.map(({ value }) => value))}
            className="text-left"
            classNamePrefix="react-select"
            placeholder="Search and select teams..."
          />
        </div>

        <div>
          <button
            onClick={handleButtonClick}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
            disabled={selectedTeams.length === 0}
          >
            Show chart
          </button>
        </div>

        <div>
          <Link
            href="/json"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Browse JSON data
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}
