"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n";
import { Logo } from "./Header";

export function Footer() {
  const t = useT();
  const cols: { h: [string, string]; links: [string, string, string][] }[] = [
    { h: ["Shop", "Beli-belah"], links: [["/shop?stream=math", "BIJAK Math", "BIJAK Math"], ["/shop?stream=sains", "BIJAK Sains", "BIJAK Sains"], ["/collections", "Collections", "Koleksi"], ["/bundles", "Bundles", "Bundel"], ["/wishlist", "Wishlist", "Senarai Hajat"]] },
    { h: ["Learn", "Belajar"], links: [["/learn", "Interactive Learning", "Pembelajaran Interaktif"], ["/method", "Our Learning Method", "Kaedah Pembelajaran Kami"], ["/parents", "For Parents", "Untuk Ibu Bapa"], ["/educators", "For Educators", "Untuk Pendidik"], ["/parents/guide", "Parenting Guide", "Panduan Ibu Bapa"]] },
    { h: ["Partner", "Berkongsi"], links: [["/partnerships", "Partnerships", "Perkongsian"], ["/join", "Join the Movement", "Sertai Gerakan"], ["/about", "About Us", "Tentang Kami"], ["/contact", "Contact", "Hubungi Kami"]] },
    { h: ["Trust & Support", "Kepercayaan & Sokongan"], links: [["/policies/delivery", "Delivery Information", "Maklumat Penghantaran"], ["/policies/digital-access", "Digital Access", "Akses Digital"], ["/policies/refunds", "Refund Policy", "Dasar Bayaran Balik"], ["/policies/terms", "Terms & Conditions", "Terma & Syarat"], ["/policies/privacy", "Privacy Policy", "Dasar Privasi"], ["/policies/quality", "Product Quality", "Kualiti Produk"], ["/policies/support", "Customer Support", "Sokongan Pelanggan"]] },
  ];
  return (
    <footer className="on-dark relative overflow-hidden bg-night text-white">
      <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(800px 400px at 10% 0%, #6c3df0 0%, transparent 60%), radial-gradient(700px 400px at 100% 100%, #ff4fa3 0%, transparent 55%)" }} aria-hidden />
      <div className="container-x relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <Logo light />
            <p className="mt-4 font-display text-xl font-bold">{t("Learn Smarter. Think Deeper. Build the Future.", "Belajar Lebih Bijak. Fikir Lebih Mendalam. Bina Masa Depan.")}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{t("Mathematics and Science publications and learning experiences from kindergarten to secondary school. Don't just prepare your children for their next examination. Prepare them for their future.", "Penerbitan dan pengalaman pembelajaran Matematik dan Sains dari tadika hingga sekolah menengah. Jangan sekadar menyediakan anak anda untuk peperiksaan seterusnya. Sediakan mereka untuk masa depan.")}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {cols.map((c) => (
              <nav key={c.h[0]} aria-label={t(...c.h)}>
                <h2 className="mb-3 font-display text-base font-bold text-sun">{t(...c.h)}</h2>
                <ul className="space-y-2 text-sm">
                  {c.links.map(([h, en, ms]) => (<li key={h}><Link href={h} className="text-white/80 underline-offset-4 hover:text-white hover:underline">{t(en, ms)}</Link></li>))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-3 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/65">
          <p>{t("All prices are in Malaysian Ringgit (MYR). Mascots and artwork are original BIJAK creations. Dr. Axel Orion is a fictional character; he does not represent, and is not endorsed by, any real person. BIJAK Production does not claim Ministry of Education approval or guaranteed academic results.", "Semua harga dalam Ringgit Malaysia (MYR). Maskot dan karya seni ialah ciptaan asli BIJAK. Dr. Axel Orion ialah watak fiksyen; beliau tidak mewakili, dan tidak disokong oleh, mana-mana individu sebenar. BIJAK Production tidak mendakwa kelulusan Kementerian Pendidikan atau jaminan keputusan akademik.")}</p>
          <p className="flex flex-wrap items-center justify-between gap-2 text-white/80">
            <span>© {new Date().getFullYear()} BIJAK Production · {t("A STRATA Agentic Initiative.", "Inisiatif STRATA Agentic.")}</span>
            <span className="font-display font-bold tracking-wide">{t("Intelligence. Research. Innovation.", "Kecerdasan. Penyelidikan. Inovasi.")}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
