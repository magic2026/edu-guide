"use client";

import Link from "next/link";

interface TopicCardProps {
  slug: string;
  icon: string;
  title: string;
  summary: string;
}

export default function TopicCard({ slug, icon, title, summary }: TopicCardProps) {
  return (
    <Link href={`/topics/${slug}`} className="block group">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-300">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">{summary}</p>
        <div className="mt-4 text-blue-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          查看详情 →
        </div>
      </div>
    </Link>
  );
}
