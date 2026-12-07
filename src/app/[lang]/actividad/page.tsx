import { notFound } from "next/navigation";
import { ActivityListPage, listMetadata } from "@/components/ActivityListPage";
import { isPrefixedLocale } from "@/data/idiomas";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return listMetadata(lang);
}

export default async function LocaleActivityPage({ params }: Props) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return <ActivityListPage locale={lang} />;
}
