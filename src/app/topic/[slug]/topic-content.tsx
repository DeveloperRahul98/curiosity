"use client";

import { MDXRemote } from "next-mdx-remote/rsc";

export function TopicContent({ content }: { content: string }) {
  return (
    <div className="prose prose-base prose-invert max-w-none prose-p:text-muted prose-p:leading-7 prose-p:mb-4 prose-headings:text-foreground prose-strong:text-foreground prose-a:text-accent prose-a:underline-offset-2">
      <MDXRemote source={content} />
    </div>
  );
}
