import Image from "next/image";
import { content, whatsappLink } from "@/content";

export default function Home() {
  return (
    <main className="bg-[#FDF9F3] text-[#2B2B2B]">
      <section className="px-6 py-28 text-center">
        <h1 className="text-5xl font-bold text-[#9B2C4D]">{content.businessName}</h1>
        <p className="mx-auto mt-4 max-w-xl text-xl">{content.tagline}</p>
        <p className="mt-2 text-sm opacity-70">{content.city} & destination weddings</p>
        <a
          href={whatsappLink()}
          target="_blank"
          className="mt-8 inline-block rounded-full bg-[#E8A13D] px-8 py-3 font-semibold"
        >
          Get Free Quote on WhatsApp
        </a>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {content.services.map((s) => (
          <div key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-[#9B2C4D]">{s.title}</h3>
            <p className="mt-2 text-sm">{s.desc}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Our Work</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {content.gallery.map((g) => (
            <div key={g.image} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e9e1d6]">
              <Image src={g.image} alt={g.caption} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              <p className="absolute bottom-0 w-full bg-black/40 p-2 text-center text-xs text-white">
                {g.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Packages</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {content.packages.map((p) => (
            <div key={p.name} className="rounded-2xl border border-[#E8A13D] bg-white p-8">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="my-3 text-3xl font-bold text-[#9B2C4D]">{p.price}</p>
              <ul className="space-y-1 text-sm">
                {p.items.map((i) => (
                  <li key={i}>✓ {i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold">Happy Couples</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {content.testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm">&ldquo;{t.text}&rdquo;</p>
              <p className="mt-4 font-semibold text-[#9B2C4D]">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">FAQ</h2>
        {content.faqs.map((f) => (
          <details key={f.q} className="mb-3 rounded-xl bg-white p-4">
            <summary className="cursor-pointer font-semibold">{f.q}</summary>
            <p className="mt-2 text-sm">{f.a}</p>
          </details>
        ))}
      </section>

      <footer className="bg-[#2B2B2B] py-10 text-center text-sm text-white">
        {content.businessName} · {content.city}
      </footer>

      <a
        href={whatsappLink()}
        target="_blank"
        className="fixed bottom-6 right-6 rounded-full bg-green-500 px-5 py-3 font-semibold text-white shadow-lg"
      >
        WhatsApp
      </a>
    </main>
  );
}