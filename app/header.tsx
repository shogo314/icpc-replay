import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-2xl font-bold text-gray-800">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            ICPC Replay
          </Link>
        </p>
        <nav aria-label="サイト内ナビゲーション" className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/calendar" className="text-sm font-medium">
            ICPCカレンダー
          </Link>
          <Link href="/regions" className="text-sm font-medium">
            大会ガイド
          </Link>
        </nav>
      </div>
    </header>
  );
}
