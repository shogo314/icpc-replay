import { contestGroups } from "../standings_data";

export default function JsonPage() {
  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">JSON Data</h1>
      <div className="space-y-6">
        {contestGroups.map(({ slug, name, contests }) => (
          <section key={slug} aria-labelledby={`json-${slug}`}>
            <h2 id={`json-${slug}`} className="mb-2 text-xl font-semibold">{name}</h2>
            <ul className="list-disc space-y-2 pl-5">
              {contests.map((contest) => (
                <li key={contest.id}>
                  <a
                    href={`/json/standings_${contest.id}.json`}
                    className="text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contest.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
