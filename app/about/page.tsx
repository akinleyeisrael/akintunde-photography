import Image from "next/image";
import { Poppins, Urbanist } from "next/font/google";
import { defineQuery, PortableText, type PortableTextBlock } from "next-sanity";
import { client, urlFor } from "@/sanity/lib/home";

const urbanist = Urbanist({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"] });

const ABOUT_QUERY = defineQuery(`*[_id == "aboutPage"][0]{ title, portrait, bio, email }`);

type About = {
  title?: string;
  portrait?: { asset?: { _ref: string } };
  bio?: PortableTextBlock[];
  email?: string;
} | null;

export const revalidate = 60;

export default async function AboutPage() {
  const data = await client.fetch<About>(ABOUT_QUERY);

  return (
    <main className={`${poppins.className} min-h-screen bg-black px-6 py-16 text-neutral-200 md:py-28`}>
      <h1 className={`${urbanist.className} mb-16 text-center text-5xl md:mb-32 md:text-8xl`}>
        {data?.title ?? "About & Contact"}
      </h1>

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-12 md:flex-row md:items-start">
        {data?.portrait?.asset && (
          <Image
            src={urlFor(data.portrait).width(720).height(720).auto("format").url()}
            alt="Portrait of Akintunde"
            width={360}
            height={360}
            className="shrink-0 rounded-full"
          />
        )}

        <div className="max-w-xl space-y-6 text-lg leading-relaxed md:text-2xl [&_a]:underline [&_a]:underline-offset-4">
          {data?.bio && <PortableText value={data.bio} />}
          {data?.email && (
            <p>
              <a href={`mailto:${data.email}`}>{data.email}</a>
            </p>
          )}
        </div>
      </div>
    </main>
  );
}