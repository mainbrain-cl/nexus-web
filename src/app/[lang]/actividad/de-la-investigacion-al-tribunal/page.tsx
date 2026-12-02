import { notFound } from "next/navigation";
import { ArticlePage, articleMetadata } from "@/components/ArticlePage";
import { isPrefixedLocale } from "@/data/idiomas";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return articleMetadata(lang);
}

export default async function LocaleTalkPage({ params }: Props) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <ArticlePage locale={lang} />;
}
