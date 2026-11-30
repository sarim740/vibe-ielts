import type { Metadata } from "next";
import Link from "next/link";
import { IELTS_BLOG_POSTS } from "@/lib/blog/posts";
import { BookOpen, Clock, Calendar, ArrowRight, User } from "lucide-react";

export const metadata: Metadata = {
  title: "IELTS UAE Blog | Exam Guides, Tips & Study Resources",
  description:
    "Read practical IELTS preparation guides for UAE residents, including study plans, exam booking, band scores and skill practice.",
  alternates: {
    canonical: "https://uae.ielts-vibe.com/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Blog Hero Header */}
      <section className="bg-gradient-to-b from-navy-950 to-navy-900 text-white py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-950 border border-sky-700/50 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
            IELTS Knowledge Base
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            IELTS Blog & Preparation Guides UAE
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Explore practical guides to choosing an IELTS test, organizing your study time and improving individual language skills. Our articles are designed to help you make informed decisions at every stage of preparation.
          </p>
        </div>
      </section>

      {/* Blog Articles Grid */}
      <section className="py-14 sm:py-18 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {IELTS_BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md hover:border-sky-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-600">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTimeMins} min read
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-navy-900 leading-snug line-clamp-2 hover:text-sky-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {post.author}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
