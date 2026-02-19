import TopicCard from "@/components/TopicCard";
import ChatBox from "@/components/ChatBox";
import { topics } from "@/data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          孩子的教育选择，不再迷茫
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
          汇集网络优质内容，围绕 7
          个核心教育话题，为家长提供结构化的信息整理和 AI
          智能问答，帮助你做出更明智的选择。
        </p>
      </div>

      {/* Topic Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <TopicCard
            key={topic.slug}
            slug={topic.slug}
            icon={topic.icon}
            title={topic.title}
            summary={topic.summary}
          />
        ))}
      </div>

      {/* AI Chat Hint */}
      <div className="mt-12 text-center">
        <p className="text-sm text-gray-400">
          点击右下角按钮，随时向 AI 教育顾问提问
        </p>
      </div>

      {/* Global ChatBox */}
      <ChatBox />
    </>
  );
}
