import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Pill } from "@/components/ui/Pill";
import { getPublishedBlogBySlug, getRelatedBlogs } from "@/lib/blogs";
import { CONTACT, pageMetadata, blogPostingJsonLd, safeJsonLd } from "@/lib/seo";
import styles from "../Blog.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: [
      post.title,
      post.category,
      "Navi Mumbai plots",
      "Panvel land guide",
      post.author,
      "PlotInNaviMumbai",
    ].filter(Boolean),
  });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function renderContent(raw: string) {
  const blocks = raw.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return blocks.map((block, idx) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={idx} className={styles.articleH2}>
          {block.replace(/^##\s+/, "")}
        </h2>
      );
    }
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length > 0 && lines.every((l) => l.startsWith("- ") || l.startsWith("* "))) {
      return (
        <ul key={idx} className={styles.articleList}>
          {lines.map((l, i) => (
            <li key={i}>{l.replace(/^[-*]\s+/, "")}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className={styles.articleP}>
        {block}
      </p>
    );
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedBlogBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedBlogs(slug, 3);

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(blogPostingJsonLd(post)) }}
      />
      <SmartHeader />

      <main>

      <article>
        <header className={styles.articleHero}>
          <div className={styles.container}>
            <Link href="/blog" className={styles.backLink}>
              ← Back to Blog
            </Link>
            <div>
              <span className={styles.catBadge}>{post.category}</span>
            </div>
            <h1 className={styles.articleTitle}>{post.title}</h1>
            <div className={styles.articleMeta}>
              <span>By {post.author}</span>
              <span aria-hidden>·</span>
              <span>{formatDate(post.publishedAt)}</span>
              <span aria-hidden>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        <div className={`${styles.container} ${styles.coverWrap}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- article cover photo */}
          <img src={post.coverImage} alt={post.title} className={styles.coverImg} />
        </div>

        <div className={styles.container}>
          <div className={styles.articleBody}>
            <p className={styles.articleLead}>{post.excerpt}</p>
            {renderContent(post.content)}

            <div
              style={{
                marginTop: 28,
                padding: 28,
                borderRadius: 18,
                background: "#071525",
                color: "#ffffff",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 14,
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: 22,
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
              >
                Have a question about a Navi Mumbai plot?
              </p>
              <p style={{ color: "rgba(255,255,255,0.78)", fontSize: 15, lineHeight: 1.55 }}>
                Review paperwork, 7/12 extracts, and MahaRERA approvals directly with Rohit
                Kumawat before you visit any site.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <Pill href={CONTACT.whatsapp}>WhatsApp Rohit</Pill>
                <Pill href="/contact" className="pill-dark">
                  Book Site Visit
                </Pill>
              </div>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={styles.container}>
            <h2 className={styles.relatedTitle}>More buyer guides</h2>
            <div className={styles.grid}>
              {related.map((item) => (
                <Link key={item._id} href={`/blog/${item.slug}`} className={styles.card}>
                  <div className={styles.cardImgWrap}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- related blog cover */}
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <span className={styles.catBadge}>{item.category}</span>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <div className={styles.cardFooter}>
                      <span>{formatDate(item.publishedAt)}</span>
                      <span>{item.readTime} →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      </main>

      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
