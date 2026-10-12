import { getAllPosts, getPostBySlug } from "../../../lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import type { Metadata } from "next";
import { Lora } from "next/font/google";
import ReadingProgressBar from "../../../components/ReadingProgressBar";
import "highlight.js/styles/github-dark.css";

const lora = Lora({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === resolvedParams.slug);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  return (
    <main className="min-h-screen py-20 px-6 max-w-3xl mx-auto relative">
      <ReadingProgressBar />

      <Link
        href="/blog"
        className="text-secondary hover:text-accent flex items-center gap-2 transition-colors mb-12 w-fit font-medium text-sm"
      >
        ← Back to Posts
      </Link>

      <article>
        <header className="mb-12 border-b border-surface pb-8">
          <div className="flex flex-wrap items-center gap-4 text-secondary text-sm font-medium mb-6">
            <span className="text-accent bg-accent/10 px-3 py-1 rounded-full uppercase tracking-wider text-xs font-semibold">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span className="w-1.5 h-1.5 bg-surface rounded-full" />
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary leading-tight">
            {post.title}
          </h1>
        </header>

        {/* Article Body with Lora Serif & Syntax Highlighting */}
        <div className={`prose prose-lg max-w-none prose-headings:text-primary prose-headings:font-bold prose-p:text-primary prose-strong:text-primary prose-li:text-primary prose-em:text-secondary ${lora.className}`}>
          
          <p className="text-xl leading-relaxed text-secondary font-medium mb-12 font-sans">
            {post.excerpt}
          </p>
          
          {/* Markdown Content with KaTeX & Code Highlighting */}
          <div className="text-primary leading-loose space-y-6">
            <ReactMarkdown 
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex, rehypeHighlight]}
            >
              {post.content}
            </ReactMarkdown>
          </div>
          
        </div>

        {/* Previous / Next Article Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 pt-8 border-t border-surface">
          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="p-5 rounded-2xl bg-surface/50 hover:bg-surface border border-surface transition-all group block"
            >
              <span className="text-xs font-semibold text-secondary block mb-1">
                ← Previous Article
              </span>
              <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                {prevPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextPost ? (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="p-5 rounded-2xl bg-surface/50 hover:bg-surface border border-surface transition-all text-right group block"
            >
              <span className="text-xs font-semibold text-secondary block mb-1">
                Next Article →
              </span>
              <span className="text-sm font-bold text-primary group-hover:text-accent transition-colors line-clamp-2">
                {nextPost.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </article>
    </main>
  );
}
