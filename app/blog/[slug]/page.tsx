import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import BlogPostView from "@/components/pages/product/BlogPostView";
import { getBlogPost, getBlogPostSlugs } from "@/lib/blog/content";
import {
  formatIso,
  ogImageUrl,
  readingTimeMinutes,
} from "@/lib/blog/types";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

function preferredCanonical(value: string) {
  const absolute = absoluteUrl(value);
  try {
    const url = new URL(absolute);
    if (url.hostname === "dodoxhq.com") {
      url.hostname = "www.dodoxhq.com";
    }
    return url.toString();
  } catch {
    return absolute;
  }
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getBlogPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getBlogPost(slug, false);

  if (!post) {
    return { title: `Blog · ${SITE_NAME}` };
  }

  const title = post.seo?.title || `${post.title} · ${SITE_NAME}`;
  const description = post.seo?.description || post.excerpt || "";
  const image = ogImageUrl(post.seo?.image || post.coverImage, post.title);
  const canonicalPath = preferredCanonical(
    post.seo?.canonicalUrl || `/blog/${post.slug}`,
  );
  const noIndex = Boolean(post.seo?.noIndex);

  const metadata = pageMetadata({
    path: canonicalPath.startsWith("http") ? `/blog/${post.slug}` : canonicalPath,
    title,
    description,
    image,
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  });

  return {
    ...metadata,
    authors: post.author?.name ? [{ name: post.author.name }] : undefined,
    alternates: {
      ...metadata.alternates,
      canonical: preferredCanonical(
        post.seo?.canonicalUrl || absoluteUrl(`/blog/${post.slug}`),
      ),
      types: {
        "application/rss+xml": absoluteUrl("/rss.xml"),
        "text/markdown": absoluteUrl(`/blog/${post.slug}.md`),
      },
    },
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: formatIso(post.publishedAt),
      modifiedTime: formatIso(post.updatedAt || post.publishedAt),
      authors: post.author?.name ? [post.author.name] : undefined,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const { isEnabled: isDraft } = await draftMode();
  const { post: seoPost } = await getBlogPost(slug, false);
  const { post } = isDraft
    ? await getBlogPost(slug, true)
    : { post: seoPost };
  const article = post ?? seoPost;

  if (!article) {
    notFound();
  }

  const schemaPost = seoPost ?? article;
  const canonical = preferredCanonical(
    schemaPost.seo?.canonicalUrl || absoluteUrl(`/blog/${schemaPost.slug}`),
  );
  const authorSameAs = (schemaPost.author?.sameAs ?? []).filter(
    (url) => url.trim().length > 0,
  );
  const image = ogImageUrl(
    schemaPost.seo?.image || schemaPost.coverImage,
    schemaPost.title,
  );
  const minutes = readingTimeMinutes(schemaPost.bodyText || schemaPost.excerpt);
  const faqs = (schemaPost.faqs || []).filter(
    (faq) => faq.question && faq.answer,
  );
  const wordCount = schemaPost.bodyText
    ? schemaPost.bodyText.trim().split(/\s+/).length
    : undefined;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${canonical}#article`,
          headline: schemaPost.title,
          description: schemaPost.excerpt || schemaPost.seo?.description || undefined,
          datePublished: formatIso(schemaPost.publishedAt),
          dateModified: formatIso(schemaPost.updatedAt || schemaPost.publishedAt),
          mainEntityOfPage: canonical,
          url: canonical,
          image,
          inLanguage: "en-US",
          wordCount,
          timeRequired: `PT${minutes}M`,
          articleSection: schemaPost.categories?.[0]?.title || undefined,
          keywords: schemaPost.categories
            ?.map((category) => category?.title)
            .filter(Boolean)
            .join(", "),
          author: schemaPost.author?.name
            ? {
                "@type": "Person",
                name: schemaPost.author.name,
                description: schemaPost.author.bio || undefined,
                url: absoluteUrl("/about"),
                sameAs: authorSameAs.length > 0 ? authorSameAs : undefined,
              }
            : { "@id": `${SITE_URL}#organization` },
          publisher: { "@id": `${SITE_URL}#organization` },
          isPartOf: { "@id": `${SITE_URL}#website` },
          about: { "@id": `${SITE_URL}#software` },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: schemaPost.title, path: `/blog/${schemaPost.slug}` },
        ])}
      />
      {faqs.length > 0 ? <JsonLd data={faqJsonLd(faqs as { question: string; answer: string }[])} /> : null}
      <BlogPostView post={article} />
    </main>
  );
}
