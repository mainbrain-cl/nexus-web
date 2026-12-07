import { notFound } from "next/navigation";
import { PostPage, postMetadata } from "@/components/PostPage";
import { findPost, posts } from "@/data/articulos";

// Artículos de Actividad en español. La exposición tiene su propia carpeta, que manda sobre esta ruta.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return postMetadata(post, "es");
}

export default async function EsPostPage({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();
  return <PostPage post={post} locale="es" />;
}
