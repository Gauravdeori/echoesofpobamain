import { ReactNode } from "react";
import { Leaf } from "lucide-react";
import Header from "@/components/Header";
import Contact from "@/components/Contact";

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  children: ReactNode;
}

/** Shared shell for the Privacy Policy and Terms & Conditions pages. */
const LegalLayout = ({ eyebrow, title, intro, lastUpdated, children }: LegalLayoutProps) => (
  <div className="min-h-screen bg-background animate-fade-in">
    <Header />

    <main>
      {/* Title panel */}
      <section className="px-4 md:px-8 pt-4 md:pt-6 pb-10 md:pb-14">
        <div className="container-wide">
          <div className="bg-secondary/50 rounded-[1.5rem] sm:rounded-[1.75rem] md:rounded-[2.25rem] px-5 py-9 sm:px-8 sm:py-12 md:px-14 md:py-16">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-[15px] h-[15px] text-moss" />
              <span className="text-[10px] md:text-[11px] font-bold text-moss uppercase tracking-[0.16em]">
                {eyebrow}
              </span>
            </div>

            <h1 className="font-display text-[28px] sm:text-[36px] lg:text-[44px] font-bold leading-[1.15] tracking-[-0.01em] text-foreground mb-4 max-w-3xl">
              {title}
            </h1>

            <p className="text-[13.5px] sm:text-[14px] md:text-[15px] text-foreground/65 leading-[1.8] max-w-2xl">
              {intro}
            </p>

            <p className="text-[12px] text-foreground/45 mt-6">Last updated: {lastUpdated}</p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="px-4 md:px-8 pb-16 md:pb-24">
        <div className="container-wide">
          <div className="max-w-3xl space-y-9 md:space-y-10">{children}</div>
        </div>
      </section>
    </main>

    <Contact />
  </div>
);

/** One numbered/titled clause within a legal page. */
export const LegalSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section>
    <h2 className="font-display text-[19px] md:text-[21px] font-bold text-foreground leading-snug mb-3">
      {title}
    </h2>
    <div className="space-y-3 text-[13.5px] md:text-[15px] text-foreground/70 leading-[1.85]">
      {children}
    </div>
  </section>
);

/** Bulleted list with the site's spacing rhythm. */
export const LegalList = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc pl-5 space-y-2 marker:text-moss">
    {items.map((item, idx) => (
      <li key={idx}>{item}</li>
    ))}
  </ul>
);

export default LegalLayout;
