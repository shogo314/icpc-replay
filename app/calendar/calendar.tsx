"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import japaneseLocale from "@fullcalendar/react/locales/ja";
import monarchTheme from "@fullcalendar/react/themes/monarch";
import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/blue.css";
import Link from "next/link";
import { Temporal } from "temporal-polyfill";
import { useEffect, useState } from "react";
import { formatContestDates, type ScheduledContest } from "../regions/regional-schedules";

export type CalendarContest = ScheduledContest & { url: string; region: string };

type Group = { id: string; name: string; href: string };

const plugins = [dayGridPlugin, monarchTheme];
const buttonStyle = "border border-gray-300 bg-white px-3 text-sm font-medium text-gray-800 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-white";

function monthAtOffset(month: string, offset: number) {
  return Temporal.PlainYearMonth.from(month).add({ months: offset }).toString();
}

function monthTitle(value: string) {
  const { year, month } = Temporal.PlainYearMonth.from(value);
  return `${year}年${month}月`;
}

export default function Calendar({ contests, groups }: { contests: CalendarContest[]; groups: Group[] }) {
  const firstMonth = contests[0].start.slice(0, 7);
  const lastMonth = contests.reduce((last, contest) => {
    const month = (contest.end ?? contest.start).slice(0, 7);
    return month > last ? month : last;
  }, firstMonth);

  const [today, setToday] = useState("");
  const [chosenMonth, setChosenMonth] = useState("");
  const [region, setRegion] = useState("");
  const [day, setDay] = useState("");

  useEffect(() => {
    setToday(Temporal.Now.plainDateISO().toString());
  }, []);

  const todayMonth = today.slice(0, 7);
  const defaultMonth = todayMonth < firstMonth ? firstMonth : todayMonth > lastMonth ? lastMonth : todayMonth;
  const month = chosenMonth || defaultMonth;
  const monthNumber = Number(month.slice(5));
  const nextMonth = monthAtOffset(month, 1);
  const regionalContests = contests.filter((contest) => !region || contest.region === region);
  const monthContests = regionalContests.filter((contest) =>
    contest.start < `${nextMonth}-01` && (contest.end ?? contest.start) >= `${month}-01`,
  );
  const events = regionalContests.map((contest) => ({
    id: `${contest.region}/${contest.name}/${contest.start}`,
    title: contest.name,
    start: contest.start,
    // The schedule includes the last day, while FullCalendar excludes its end date.
    end: Temporal.PlainDate.from(contest.end ?? contest.start).add({ days: 1 }).toString(),
    allDay: true,
    url: contest.url,
  }));
  const visibleContests = day ? monthContests.filter((contest) => contest.start <= day && (contest.end ?? contest.start) >= day) : monthContests;
  const months = [];
  for (let value = firstMonth; value <= lastMonth; value = monthAtOffset(value, 1)) {
    months.push(value);
  }

  function changeMonth(value: string) {
    setChosenMonth(value);
    setDay("");
  }

  return (
    <div className="mt-6 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-end gap-2">
          <button type="button" className={buttonStyle} disabled={month === firstMonth}
            onClick={() => changeMonth(monthAtOffset(month, -1))}>前月</button>
          <label className="grid gap-1 text-sm font-medium">
            表示月
            <select className="rounded border border-gray-300 bg-white px-2 py-2"
              value={month} onChange={(event) => changeMonth(event.target.value)}>
              {months.map((value) => <option key={value} value={value}>{monthTitle(value)}</option>)}
            </select>
          </label>
          <button type="button" className={buttonStyle} disabled={month === lastMonth}
            onClick={() => changeMonth(monthAtOffset(month, 1))}>翌月</button>
        </div>
        <label className="grid gap-1 text-sm font-medium">
          地域
          <select className="rounded border border-gray-300 bg-white px-2 py-2"
            value={region} onChange={(event) => {
              setRegion(event.target.value);
              setDay("");
            }}>
            <option value="">すべての地域</option>
            {groups.map((group) => <option key={group.id} value={group.id}>{group.name}</option>)}
          </select>
        </label>
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white" aria-label={monthTitle(month)} role="group">
        <FullCalendar
          key={month}
          plugins={plugins}
          locale={japaneseLocale}
          timeZone="UTC"
          initialView="dayGridMonth"
          initialDate={`${month}-01`}
          now={today || `${firstMonth}-01`}
          firstDay={1}
          headerToolbar={false}
          fixedWeekCount={false}
          showNonCurrentDates={false}
          height="auto"
          dayMaxEvents={3}
          events={events}
          navLinks
          navLinkDayClick={(date) => {
            const iso = date.toISOString().slice(0, 10);
            setDay((selected) => selected === iso ? "" : iso);
          }}
          dayCellClass={({ date }) => date.toISOString().slice(0, 10) === day ? "bg-blue-50" : ""}
          dayCellInnerClass="min-h-12"
        />
      </div>
      <section aria-labelledby="calendar-schedule">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="calendar-schedule" className="text-xl font-semibold" aria-live="polite">
            {day ? `${monthNumber}月${Number(day.slice(-2))}日` : monthTitle(month)}の大会（{visibleContests.length}件）
          </h2>
          {day && <button type="button" className={buttonStyle} onClick={() => setDay("")}>月全体を表示</button>}
        </div>
        {visibleContests.length > 0 ? (
          <ul className="mt-3 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
            {visibleContests.map((contest) => {
              const group = groups.find(({ id }) => id === contest.region);
              return (
                <li key={`${contest.region}/${contest.name}/${contest.start}`} className="grid gap-1 px-4 py-3 sm:grid-cols-[12rem_1fr]">
                  <span className="text-sm text-gray-600">{formatContestDates(contest, false)}</span>
                  <div>
                    <a href={contest.url} className="font-medium">{contest.name}</a>
                    {group && <Link href={group.href} className="block w-fit text-sm text-gray-600">{group.name}</Link>}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p className="mt-3 text-gray-600">この期間に掲載されている大会はありません。</p>}
      </section>
    </div>
  );
}
