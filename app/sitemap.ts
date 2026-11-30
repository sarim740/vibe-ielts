import { MetadataRoute } from "next";
import { IELTS_BLOG_POSTS } from "@/lib/blog/posts";

const BASE_URL = "https://uae.ielts-vibe.com";

const CORE_ROUTES = [
  "",
  "/ielts-academic",
  "/ielts-general",
  "/ielts-ukvi",
  "/ielts-life-skills-a1",
  "/ielts-life-skills-b1",
  "/private-classes",
  "/intensive-course",
  "/course-fees",
  "/speaking",
  "/writing",
  "/reading",
  "/listening",
  "/writing-correction",
  "/speaking-mock-test",
  "/practice-portal",
  "/mock-tests",
  "/free-assessment",
  "/band-calculator",
  "/clb-calculator",
  "/study-plans",
  "/blog",
  "/exam-booking",
  "/exam-fees",
  "/test-centres",
  "/one-skill-retake",
  "/ielts-for-australia",
  "/ielts-for-canada",
  "/ielts-for-uk",
  "/ielts-for-nurses",
  "/success-stories",
  "/about",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = CORE_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/course-fees" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/course-fees") || route.startsWith("/free-assessment") ? 0.9 : 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = IELTS_BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...routes, ...blogRoutes];
}
