import { notFound } from "next/navigation";
import { getTopicBySlug, getAllTopicSlugs } from "@/data";
import TopicContent from "@/components/TopicContent";
import ChatBox from "@/components/ChatBox";
import Link from "next/link";

export function generateStaticParams() {
  return getAllTopicSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const topic = getTopicBySlug(slug);
    if (!topic) return { title: "未找到" };
    return {
      title: `${topic.title} - 教育选择指南`,
      description: topic.summary,
    };
  });
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  return (
    <>
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors"
      >
        ← 返回首页
      </Link>

      <TopicContent topic={topic} />

      {/* ChatBox scoped to this topic */}
      <ChatBox topicSlug={topic.slug} topicTitle={topic.title} />
    </>
  );
}
