import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { posts } from "@/data/posts";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog & Articles | Custom Development Services" },
      {
        name: "description",
        content:
          "Insights on web development, mobile apps, software consulting, and tech trends. Expert advice on scaling your business with custom software.",
      },
      { property: "og:title", content: "Blog & Articles | Custom Development Services" },
      {
        property: "og:description",
        content: "Insights on web development, mobile apps, software consulting, and tech trends.",
      },
      { property: "og:url", content: "/blog" },
      {
        name: "keywords",
        content:
          "web development agency, custom software, mobile app development, SEO, SPAs, Next.js, tech insights",
      },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: Blog,
});

const categories = [
  "All",
  "Development Services",
  "Web Development",
  "Mobile Apps",
  "Tech Insights",
  "Case Studies",
];

function Blog() {
  const [cat, setCat] = useState("All");

  const list = useMemo(() => {
    return posts.filter((p) => {
      return cat === "All" || p.category === cat;
    });
  }, [cat]);

  const featuredPost = list.length > 0 ? list[0] : null;
  const remainingPosts = list.slice(1);

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="mx-auto max-w-6xl px-5 pt-32 md:pt-40 lg:px-8">
        <h1 className="font-display text-4xl font-medium tracking-tight md:text-5xl">
          Blog & articles
        </h1>

        <div className="mt-8 flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-md border px-4 py-1.5 text-sm font-medium transition ${
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-foreground hover:bg-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {featuredPost && (
          <div className="mb-20 grid items-center gap-8 md:grid-cols-2 rounded-2xl overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <img
                src={featuredPost.cover}
                alt={featuredPost.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center py-4">
              <div className="mb-4 inline-block w-fit rounded-sm bg-muted px-2 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                News
              </div>
              <h2 className="font-display text-3xl font-medium leading-tight text-foreground md:text-4xl">
                {featuredPost.title}
              </h2>
              <p className="mt-4 text-base text-muted-foreground line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="mt-8">
                <Link
                  to="/blog/$slug"
                  params={{ slug: featuredPost.slug }}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Read more
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="mt-20">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-primary" />
            <h2 className="font-display text-2xl font-medium text-muted-foreground">
              Blog and articles
            </h2>
          </div>

          <h3 className="mb-10 font-display text-4xl font-medium text-foreground">
            Latest insights and trends
          </h3>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {remainingPosts.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
                  <img
                    src={p.cover}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-6 flex flex-col items-start">
                  <div className="mb-3 inline-block rounded-sm bg-muted px-2 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    News
                  </div>
                  <h4 className="font-display text-xl font-medium leading-snug text-foreground">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          {list.length === 0 && (
            <div className="mt-16 text-center text-sm text-muted-foreground">
              No articles found for this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
