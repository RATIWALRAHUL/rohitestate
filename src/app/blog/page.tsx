import Link from "next/link";
import { SmartHeader } from "@/components/layout/SmartHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Pill } from "@/components/ui/Pill";
import { getPublishedBlogs } from "@/lib/blogs";
import { pageMetadata } from "@/lib/seo";
import styles from "./Blog.module.css";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Blog & Buyer Guides — Navi Mumbai Plots",
  description:
    "Plain-language guides on buying plots in Navi Mumbai, checking 7/12 extracts, MahaRERA verification, and understanding Panvel, Ulwe, Kharghar, Taloja & Dronagiri.",
  path: "/blog",
  keywords: [
    "Navi Mumbai plot buyer guide",
    "how to check 7/12 extract Maharashtra",
    "MahaRERA verification guide",
    "NA plot checklist Panvel",
    "buying land in Navi Mumbai tips",
    "Atal Setu real estate blog",
    "PlotInNaviMumbai blog",
  ],
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getPublishedBlogs();
  const [featured, ...rest] = posts;

  return (
    <div className={styles.page}>
      <SmartHeader />

      <main>

      <section className={styles.hero}>
        <span className={styles.heroWord} aria-hidden>
          BLOG
        </span>
        <div className={styles.container}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>Plot Buyer Guides &amp; Market Notes</p>
            <h1 className={styles.title}>Clear insights before you buy land.</h1>
            <p className={styles.sub}>
              Honest, plain-language articles on paperwork checks, MahaRERA verification,
              infrastructure corridors, and buying plots in Navi Mumbai.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          {!featured ? (
            <div className={styles.emptyState}>
              <h2 className={styles.emptyTitle}>Articles coming soon</h2>
              <p className={styles.emptyText}>
                We are publishing practical guides on Navi Mumbai plots, 7/12 document checks,
                and MahaRERA verification. In the meantime, speak directly with Rohit Kumawat
                for any question.
              </p>
              <Pill href="/contact" className="pill-dark">
                Ask a Question
              </Pill>
            </div>
          ) : (
            <>
              <Link href={`/blog/${featured.slug}`} className={styles.featuredCard}>
                <div className={styles.featuredImgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- featured blog cover */}
                  <img
                    src={featured.coverImage}
                    alt={featured.title}
                    className={styles.featuredImg}
                  />
                </div>
                <div className={styles.featuredBody}>
                  <span className={styles.catBadge}>{featured.category}</span>
                  <h2 className={styles.featuredTitle}>{featured.title}</h2>
                  <p className={styles.excerpt}>{featured.excerpt}</p>
                  <div className={styles.metaRow}>
                    <span>{featured.author}</span>
                    <span aria-hidden>·</span>
                    <span>{formatDate(featured.publishedAt)}</span>
                    <span aria-hidden>·</span>
                    <span>{featured.readTime}</span>
                  </div>
                  <span className={styles.readMore}>Read article →</span>
                </div>
              </Link>

              {rest.length > 0 && (
                <div className={styles.grid}>
                  {rest.map((post) => (
                    <Link key={post._id} href={`/blog/${post.slug}`} className={styles.card}>
                      <div className={styles.cardImgWrap}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- blog card cover */}
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className={styles.cardImg}
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <span className={styles.catBadge}>{post.category}</span>
                        <h3 className={styles.cardTitle}>{post.title}</h3>
                        <p className={styles.cardExcerpt}>{post.excerpt}</p>
                        <div className={styles.cardFooter}>
                          <span>{formatDate(post.publishedAt)}</span>
                          <span>{post.readTime} →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      </main>

      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
