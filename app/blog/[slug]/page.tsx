import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { defineQuery, PortableText, type PortableTextBlock } from "next-sanity";
import { client, urlFor } from "@/sanity/lib/home";

const QUERY = defineQuery(`*[_type == "blogPost" && slug.current == $slug][0]{
  title, coverImage, publishedAt, body
}`);

type Post = {
  title: string;
  coverImage?: { asset?: { _ref: string } };
  publishedAt?: string;
  body?: (PortableTextBlock | { _type: "image"; _key: string; asset?: { _ref: string } })[];
} | null;

export const revalidate = 60;

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await client.fetch<Post>(QUERY, { slug });
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-bl px-6 py-16 text-neutral-950">
      <article className="mx-auto max-w-3xl">
        <Link href="/blog" className="underline">← Back to blog</Link>
        <h1 className="mt-8 text-4xl md:text-5xl">{post.title}</h1>
        {post.publishedAt && (
          <p className="mt-3 text-neutral-500">
            {new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        )}
        {post.coverImage?.asset && (
          <Image
            src={urlFor(post.coverImage).width(1600).auto("format").url()}
            alt={post.title}
            width={1600}
            height={1067}
            className="my-8 h-auto w-full"
          />
        )}
        <div className="space-y-5 text-lg leading-relaxed">
          {post.body && (
            <PortableText
              value={post.body}
              components={{
                types: {
                  image: ({ value }) =>
                    value.asset ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={urlFor(value).width(1600).auto("format").url()} alt="" className="w-full" />
                    ) : null,
                },
              }}
            />
          )}
        </div>
      </article>
    </main>
  );
}