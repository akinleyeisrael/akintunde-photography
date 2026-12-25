import Image from "next/image";
import Link from "next/link";
import { defineQuery } from "next-sanity";
import { buttonVariants } from "@/components/ui/button";
import { client, urlFor } from "@/sanity/lib/home";

const QUERY =
  defineQuery(`*[_type == "blogPost" && defined(slug.current) && defined(coverImage.asset)]
  | order(publishedAt desc){
    _id, title, coverImage, "slug": slug.current, "excerpt": pt::text(body)
  }`);

type Post = {
  _id: string;
  title: string;
  slug: string;
  coverImage: { asset: { _ref: string } };
  excerpt?: string;
};

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await client.fetch<Post[]>(QUERY);

  return (
    <main className="min-h-screen bg-[#fffffb] px-8 py-20 text-neutral-950">
      <h1 className="mb-10 text-6xl">Blog</h1>

      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post._id}>
            <Image
              src={urlFor(post.coverImage)
                .width(1200)
                .height(792)
                .auto("format")
                .url()}
              alt={post.title}
              width={1200}
              height={792}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="h-auto w-full"
            />
            <h2 className="mt-6 text-xl">{post.title}</h2>
            <p className="mt-2 line-clamp-3 text-neutral-600">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className={buttonVariants({
                variant: "outline",
                className: "mt-4 rounded-none border-neutral-900 uppercase",
              })}
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
