import { notFound } from "next/navigation";
import { PostPage, postMetadata } from "@/components/PostPage";
import { findPost, posts } from "@/data/articulos";
import { isPrefixedLocale } from "@/data/idiomas";

// Artículos de Actividad en inglés y portugués. `lang` lo genera el layout de `[lang]`.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const post = findPost(slug);
  if (!isPrefixedLocale(lang) || !post) notFound();
  return postMetadata(post, lang);
}

export default async function LocalePostPage({ params }: Props) {
  const { lang, slug } = await params;
  const post = findPost(slug);
  if (!isPrefixedLocale(lang) || !post) notFound();
  return <PostPage post={post} locale={lang} />;
}
