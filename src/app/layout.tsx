import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "教育选择指南",
  description: "帮助家长做出明智的教育选择 - 数学、英语、阅读、科学、艺术、体育、安全",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased bg-gradient-to-br from-blue-50 via-white to-emerald-50 min-h-screen">
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
            <a href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <span className="text-3xl">📚</span>
              <div>
                <h1 className="text-xl font-bold text-gray-800">教育选择指南</h1>
                <p className="text-xs text-gray-500">基于网络优质内容的结构化整理</p>
              </div>
            </a>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-gray-100 bg-white/60 mt-16">
          <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-gray-400">
            内容整理自网络公开资料，仅供参考。每个孩子都是独特的，请结合实际情况做出选择。
          </div>
        </footer>
      </body>
    </html>
  );
}
