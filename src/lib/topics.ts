import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_DIR = path.join(process.cwd(), "src/content/topics");

export interface TopicQuiz {
  question: string;
  options: string[];
  answer: number;
}

export interface TopicFrontmatter {
  title: string;
  slug: string;
  category: string;
  subcategory?: string;
  summary: string;
  heroImage: string;
  facts: string[];
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  youtubeId?: string;
  quiz?: TopicQuiz[];
  featured?: boolean;
  relatedSlugs?: string[];
}

export interface Topic extends TopicFrontmatter {
  content: string;
  readingTime: string;
}

export function getAllTopics(): Topic[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const filePath = path.join(CONTENT_DIR, filename);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);
      const frontmatter = data as TopicFrontmatter;
      const stats = readingTime(content);

      return {
        ...frontmatter,
        content,
        readingTime: stats.text,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getTopicBySlug(slug: string): Topic | undefined {
  const topics = getAllTopics();
  return topics.find((t) => t.slug === slug);
}

export function getTopicsByCategory(category: string): Topic[] {
  return getAllTopics().filter((t) => t.category === category);
}

export function getFeaturedTopics(): Topic[] {
  return getAllTopics().filter((t) => t.featured);
}

export function getAllSlugs(): string[] {
  return getAllTopics().map((t) => t.slug);
}

export function getRelatedTopics(topic: Topic, limit = 6): Topic[] {
  const all = getAllTopics().filter((t) => t.slug !== topic.slug);

  // Prioritize: same category > shared tags > random
  const scored = all.map((t) => {
    let score = 0;
    if (t.category === topic.category) score += 3;
    const sharedTags = t.tags.filter((tag) => topic.tags.includes(tag));
    score += sharedTags.length;
    if (topic.relatedSlugs?.includes(t.slug)) score += 5;
    return { topic: t, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.topic);
}
