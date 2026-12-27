import Hero from "@/app/hero/Hero";

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ndao Hisotro Kafé",
  url: "https://ndaohisotrokafe.vercel.app/",
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
      />
      <Hero />
    </main>
  );
}