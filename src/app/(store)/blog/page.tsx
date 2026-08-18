import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductArt } from "@/components/ui/ProductArt";
import { Avatar, Badge, Section } from "@/components/ui/Primitives";
import { shortDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Guides & reviews",
  description:
    "Switching guides, long-term hardware reviews and the occasional bit of chemistry — written by the people who run the shop, with no affiliate links or sponsored placements.",
};

export default function BlogPage() {
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHeader
        eyebrow="Guides & reviews"
        title="Written by people who use this stuff"
        lead="No affiliate roundups, no sponsored placements, no listicles. When a product we stock disappoints us in long-term testing, we say so here first."
        trail={[{ label: "Home", href: "/" }, { label: "Guides" }]}
        hue={268}
      />

      <div className="container-x py-12">
        <Link
          href={`/blog/${lead.slug}`}
          className="group grid overflow-hidden rounded-4xl border border-line bg-surface transition-all duration-300 hover:border-violet/40 lg:grid-cols-2"
        >
          <ProductArt hue={lead.hue} icon="bottle" className="aspect-16/10 w-full lg:aspect-auto lg:h-full" />
          <div className="flex flex-col justify-center p-8 lg:p-12">
            <div className="flex items-center gap-3 text-xs text-dim">
              <Badge>{lead.category}</Badge>
              <span>{lead.readMinutes} min read</span>
              <span>·</span>
              <span>{shortDate(lead.date)}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-cloud sm:text-3xl">
              {lead.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{lead.excerpt}</p>
            <div className="mt-7 flex items-center gap-3">
              <Avatar initials={lead.initials} hue={lead.hue} size={38} />
              <div className="text-sm">
                <div className="text-cloud">{lead.author}</div>
                <div className="text-xs text-dim">{lead.authorRole}</div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      <Section className="pt-2">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-violet/40"
            >
              <ProductArt hue={post.hue} icon="bottle" className="aspect-16/9 w-full" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-dim">
                  <Badge>{post.category}</Badge>
                  <span>{post.readMinutes} min</span>
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-cloud">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <Avatar initials={post.initials} hue={post.hue} size={32} />
                  <div className="text-xs">
                    <div className="text-cloud">{post.author}</div>
                    <div className="text-dim">{shortDate(post.date)}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
