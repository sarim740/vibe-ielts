import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IELTS_BLOG_POSTS } from "@/lib/blog/posts";
import { ChevronRight, Clock, Calendar, User, ArrowLeft, ArrowRight, BookOpen } from "lucide-react";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return IELTS_BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = IELTS_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | Vibe IELTS UAE",
    };
  }

  return {
    title: `${post.metaTitle} | Vibe IELTS UAE`,
    description: post.description,
    alternates: {
      canonical: `https://uae.ielts-vibe.com/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.description,
      url: `https://uae.ielts-vibe.com/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      siteName: "Vibe IELTS UAE",
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = IELTS_BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200 py-3 text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-navy-900 transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/blog" className="hover:text-navy-900 transition-colors">Blog</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-navy-900 font-semibold truncate max-w-xs">{post.title}</span>
        </div>
      </div>

      {/* Article Header */}
      <header className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
            <span className="px-2.5 py-0.5 rounded-full bg-sky-950 border border-sky-800 text-sky-400 font-semibold">
              {post.category}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTimeMins} min read
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Reviewed: {post.publishedAt}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            {post.description}
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
            <User className="h-4 w-4 text-sky-400" />
            <span>Author: <strong>{post.author}</strong></span>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-6">
            {post.content.split("\n\n").map((block, idx) => {
              if (block.startsWith("### ")) {
                return (
                  <h2 key={idx} className="text-xl sm:text-2xl font-bold text-navy-900 mt-8 mb-3">
                    {block.replace("### ", "")}
                  </h2>
                );
              }
              if (block.startsWith("- ")) {
                const items = block.split("\n- ");
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-2 text-sm sm:text-base">
                    {items.map((it, i) => (
                      <li key={i}>{it.replace("- ", "")}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {block}
                </p>
              );
            })}
          </div>

          {/* Contextual CTA Box */}
          <div className="mt-12 bg-sky-50 rounded-2xl p-6 sm:p-8 border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wider block">
                Next Preparation Step
              </span>
              <h3 className="text-lg font-bold text-navy-900 mt-1">
                Start Your Personalized UAE IELTS Preparation
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Book a free 15–20 minute diagnostic consultation via Google Meet with a senior trainer.
              </p>
            </div>
            <Link
              href={post.internalCtaUrl}
              className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider shadow whitespace-nowrap"
            >
              {post.internalCtaText} →
            </Link>
          </div>

          {/* Navigation Back to Blog */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between text-xs">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-sky-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all IELTS articles</span>
            </Link>
            <Link
              href="/course-fees"
              className="font-semibold text-sky-600 hover:underline"
            >
              View 1-on-1 Packages (AED 49+)
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
