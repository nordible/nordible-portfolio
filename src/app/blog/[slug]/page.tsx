import type { Metadata } from 'next';
import RouteClientWrapper from '@/components/RouteClientWrapper';
import BlogPost from '@/components/BlogPost';
import { articlesBySlug } from '@/data/blogContent';
import { buildArticleSchemaGraph } from '@/lib/articleSchema';

export function generateStaticParams() {
  return Object.keys(articlesBySlug).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesBySlug[slug]?.de || articlesBySlug[slug]?.en;
  return {
    title: article ? `${article.title} | Nordible Technologies` : 'Blog | Nordible Technologies',
    description: article?.tldr || article?.introParagraphs?.[0],
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articlesBySlug[slug]?.de || articlesBySlug[slug]?.en;
  const articleGraph = article
    ? buildArticleSchemaGraph(article, 'de', `/blog/${slug}`)
    : null;

  return (
    <>
      {articleGraph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleGraph).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <RouteClientWrapper>
        <BlogPost slug={slug} />
      </RouteClientWrapper>
    </>
  );
}
