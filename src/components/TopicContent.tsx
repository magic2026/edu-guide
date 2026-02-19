"use client";

import { Topic } from "@/data/types";

export default function TopicContent({ topic }: { topic: Topic }) {
  return (
    <article>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{topic.icon}</span>
          <h1 className="text-3xl font-bold text-gray-800">{topic.title}</h1>
        </div>
        <p className="text-gray-600 text-lg leading-relaxed">{topic.summary}</p>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {topic.sections.map((section, i) => (
          <section key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold">
                {i + 1}
              </span>
              {section.title}
            </h2>
            <div className="text-gray-600 leading-relaxed whitespace-pre-line">
              {section.content}
            </div>

            {/* Comparison table */}
            {section.comparison && (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr>
                      {section.comparison.headers.map((h, j) => (
                        <th
                          key={j}
                          className="bg-blue-50 text-blue-800 font-semibold px-4 py-3 text-left border border-blue-100 first:rounded-tl-lg last:rounded-tr-lg"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.comparison.rows.map((row, j) => (
                      <tr key={j} className={j % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        {row.map((cell, k) => (
                          <td key={k} className="px-4 py-3 border border-gray-100 text-gray-600">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Key Takeaways */}
      <section className="mt-8 bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
        <h2 className="text-xl font-bold text-emerald-800 mb-4">💡 核心要点</h2>
        <ul className="space-y-3">
          {topic.keyTakeaways.map((t, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
              <span className="text-emerald-900">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* References */}
      {topic.references.length > 0 && (
        <section className="mt-8 bg-gray-50 rounded-2xl p-6 border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-600 mb-3">📖 参考来源</h2>
          <ul className="space-y-2">
            {topic.references.map((ref, i) => (
              <li key={i}>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:text-blue-700 hover:underline"
                >
                  {ref.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
