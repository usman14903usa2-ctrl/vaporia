import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/blog";
import { bestsellers } from "@/lib/products";
import { ProductArt } from "@/components/ui/ProductArt";
import { ProductCard } from "@/components/store/ProductCard";
import { Avatar, Badge, Breadcrumbs, Section, SectionHeading } from "@/components/ui/Primitives";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <div className="container-x pt-8">
        <Breadcrumbs
          trail={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/blog" },
            { label: post.category },
          ]}
        />
      </div>

      <article className="container-x">
        <header className="mx-auto max-w-3xl pb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-dim">
            <Badge>{post.category}</Badge>
            <span>{post.readMinutes} min read</span>
            <span>·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </div>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-cloud sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-4 border-t border-line pt-8">
            <Avatar initials={post.initials} hue={post.hue} size={44} />
            <div className="text-sm">
              <div className="text-cloud">{post.author}</div>
              <div className="text-xs text-dim">{post.authorRole}</div>
            </div>
          </div>
        </header>

        <ProductArt hue={post.hue} icon="bottle" className="aspect-21/9 w-full rounded-4xl border border-line" />

        <div className="prose-vp mx-auto max-w-3xl py-12 text-base text-muted">
          {post.sections.map((section, i) => (
            <section key={section.heading ?? `s-${i}`}>
              {section.heading ? <h2 className="text-cloud">{section.heading}</h2> : null}
              {section.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item.slice(0, 40)}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.callout ? (
                <aside className="my-7 rounded-2xl border border-violet/30 bg-violet/[0.07] p-5 text-sm leading-relaxed text-cloud">
                  {section.callout}
                </aside>
              ) : null}
            </section>
          ))}

          <hr className="my-10 border-line" />
          <p className="text-sm text-dim">
            Nothing in this article is medical advice. It is what our team has observed across
            thousands of customer conversations. If you are trying to stop smoking and want clinical
            support, your GP or a local stop-smoking service can help free of charge.
          </p>
        </div>
      </article>

      <Section className="border-t border-line bg-surface/30">
        <SectionHeading
          title="Products mentioned in this kind of guide"
          action={
            <Link
              href="/shop"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-cloud hover:border-violet/60"
            >
              Shop everything
            </Link>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="Keep reading" />
        <div className="grid gap-5 md:grid-cols-2">
          {more.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex gap-5 rounded-3xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40"
            >
              <ProductArt hue={p.hue} icon="bottle" className="h-24 w-24 shrink-0 rounded-2xl" />
              <div>
                <Badge>{p.category}</Badge>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-cloud">
                  {p.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
