import { Topic } from "./types";
import { mathOlympiad } from "./topics/math-olympiad";
import { englishReading } from "./topics/english-reading";
import { chineseReading } from "./topics/chinese-reading";
import { science } from "./topics/science";
import { art } from "./topics/art";
import { sports } from "./topics/sports";
import { socialSafety } from "./topics/social-safety";

export const topics: Topic[] = [
  mathOlympiad,
  englishReading,
  chineseReading,
  science,
  art,
  sports,
  socialSafety,
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getAllTopicSlugs(): string[] {
  return topics.map((t) => t.slug);
}
