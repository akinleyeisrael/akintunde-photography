import Image from "next/image";
import Link from "next/link";
import { defineQuery } from "next-sanity";
import { client, urlFor } from "@/sanity/lib/home";

const QUERY =
  defineQuery(`*[_type == "blogPost" && defined(slug.current) && defined(coverImage.asset)]
  | order(publishedAt desc){
    _id, title, coverImage, publishedAt, "slug": slug.current, "excerpt": pt::text(body)
  }`);

type Post = {
  _id: string;
  title: string;
  slug: string;
  publishedAt?: string;
  coverImage: { asset: { _ref: string } };
  excerpt?: string;
};

export const revalidate = 60;

function PostCard({ post, featured }: { post: Post; featured?: boolean }) {
  const href = `/blog/${post.slug}`;

  return (
    <article
      className={
        featured
          ? "grid items-center gap-8 border-b border-neutral-800 pb-16 lg:grid-cols-[3fr_2fr] lg:gap-14"
          : "flex flex-col"
      }
    >
      <Link href={href} className="group relative block aspect-[3/2] overflow-hidden">
        <Image
          src={urlFor(post.coverImage).width(1800).height(1200).auto("format").url()}
          alt={post.title}
          fill
          priority={featured}
          sizes={featured ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>

      <div className={featured ? "" : "flex flex-1 flex-col pt-6"}>
        {post.publishedAt && (
          <p className="text-sm text-neutral-400">
            {new Date(post.publishedAt).toLocaleDateString("en-GB", {
              day: "numeric", month: "long", year: "numeric",
            })}
          </p>
        )}
        <h2 className={`mt-2 font-serif leading-tight ${featured ? "text-3xl md:text-5xl" : "text-2xl"}`}>
          {post.title}
        </h2>
        <p className="mt-4 line-clamp-3 leading-7 text-neutral-300">{post.excerpt}</p>

        {/* mt-auto keeps the buttons level across each row */}
        <div className={featured ? "mt-8" : "mt-auto pt-6"}>
          <Link
            href={href}
            aria-label={`Read more: ${post.title}`}
            className="group inline-flex items-center gap-3 border border-white px-6 py-3 text-sm uppercase tracking-widest transition-colors hover:bg-white hover:text-black"
          >
            Read more
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default async function BlogPage() {
  const posts = await client.fetch<Post[]>(QUERY);
  const [latest, ...rest] = posts;

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-12 text-5xl md:text-7xl">Blog</h1>

        {!latest && <p className="text-neutral-400">No posts yet.</p>}
        {latest && <PostCard post={latest} featured />}

        {rest.length > 0 && (
          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}