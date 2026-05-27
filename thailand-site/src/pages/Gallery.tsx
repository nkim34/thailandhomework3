import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import beachImg from "@assets/ai-image_1779921598550.jpg";
import { Palmtree, Map, Utensils, Flower2 } from "lucide-react";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navigation variant="sticky" showBack />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <header className="text-center mb-24">
          <h1 className="text-4xl md:text-6xl font-serif text-brand-sand tracking-tight">
            Discover <span className="font-serif italic text-brand-gold">Magical</span> Thailand
          </h1>
        </header>

        <SectionDivider />

        {/* Featured Image */}
        <RevealSection className="py-16">
          <div className="relative mx-auto max-w-5xl">
            <div className="relative p-2 border border-border before:content-[''] before:absolute before:top-[-4px] before:left-[-4px] before:w-4 before:h-4 before:border-t before:border-l before:border-brand-gold after:content-[''] after:absolute after:bottom-[-4px] after:right-[-4px] after:w-4 after:h-4 after:border-b after:border-r after:border-brand-gold">
              <img src={beachImg} alt="Railay Beach, Krabi" className="w-full h-auto object-cover aspect-[21/9] rounded-sm filter brightness-90 contrast-125" />
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="font-serif text-xl md:text-2xl text-brand-sand italic tracking-wide">Railay Beach, Krabi</p>
              <span className="px-3 py-1 text-[10px] uppercase tracking-widest border border-brand-gold/30 text-brand-gold rounded-full bg-brand-gold/5">AI Generated</span>
            </div>
          </div>
        </RevealSection>

        <SectionDivider />

        {/* Destinations Grid */}
        <RevealSection className="py-16">
          <h2 className="text-2xl md:text-3xl font-serif text-brand-sand mb-12 text-center">Curated Destinations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <DestinationCard
              seed="krabi"
              title="Krabi"
              desc="Limestone karsts and emerald waters."
              tag="Beaches & Islands"
            />
            <DestinationCard
              seed="chiangmai"
              title="Chiang Mai"
              desc="Mist-shrouded mountains and golden temples."
              tag="Culture & History"
            />
            <DestinationCard
              seed="kohsamui"
              title="Koh Samui"
              desc="Palm-fringed beaches and luxury retreats."
              tag="Beaches & Islands"
            />
            <DestinationCard
              seed="ayutthaya"
              title="Ayutthaya"
              desc="The ancient capital's glorious ruins."
              tag="Culture & History"
            />
          </div>
        </RevealSection>

        <SectionDivider />

        {/* Experiences Strip */}
        <RevealSection className="py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ExperienceCard icon={<Palmtree className="w-6 h-6 text-brand-gold mb-4" />} title="Island Hopping" desc="Sail the Andaman Sea in a traditional longtail boat." />
            <ExperienceCard icon={<Map className="w-6 h-6 text-brand-gold mb-4" />} title="Temple Trails" desc="Discover sacred spaces and Buddhist heritage." />
            <ExperienceCard icon={<Utensils className="w-6 h-6 text-brand-gold mb-4" />} title="Street Food" desc="A symphony of spice, sweet, and sour in every bite." />
            <ExperienceCard icon={<Flower2 className="w-6 h-6 text-brand-gold mb-4" />} title="Spa & Wellness" desc="Rejuvenate with ancient Thai massage rituals." />
          </div>
        </RevealSection>

        <SectionDivider />

        {/* Pull Quote */}
        <RevealSection className="py-24 max-w-4xl mx-auto text-center">
          <blockquote className="text-3xl md:text-5xl font-serif leading-snug text-brand-sand font-light">
            "Not all who wander are lost — some are just <span className="italic text-brand-gold">discovering Thailand</span>."
          </blockquote>
          <cite className="block mt-8 text-muted-foreground uppercase tracking-widest text-sm">— The Discerning Traveler</cite>
        </RevealSection>

        <SectionDivider />

        {/* CTA Banner */}
        <RevealSection className="py-16">
          <div className="relative overflow-hidden rounded-sm border border-brand-gold/20 bg-gradient-to-br from-brand-teal/20 to-background p-12 md:p-20 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.1)_0%,transparent_70%)]" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-serif text-brand-sand mb-8">
                Ready to Experience <span className="italic text-brand-gold">Paradise</span>?
              </h2>
              <button className="bg-brand-gold text-brand-deep px-8 py-4 rounded-sm uppercase tracking-widest text-sm font-semibold shadow-[0_0_20px_rgba(212,168,67,0.2)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(212,168,67,0.3)] transition-all duration-300">
                Plan Your Journey &rarr;
              </button>
            </div>
          </div>
        </RevealSection>
      </main>

      <footer className="border-t border-border py-12 text-center text-muted-foreground">
        <div className="mb-4">
          <span className="font-serif italic text-brand-gold text-xl mr-2">Amazing</span>
          <span className="font-serif text-brand-sand text-2xl">Thailand</span>
        </div>
        <p className="text-xs tracking-widest uppercase font-light">Crafted with love for Thailand &hearts;</p>
      </footer>
    </div>
  );
}

function SectionDivider() {
  return <hr className="border-t border-brand-gold/10 w-full max-w-3xl mx-auto" />;
}

function RevealSection({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const ref = useScrollReveal();
  return (
    <section ref={ref} className={`reveal-on-scroll ${className}`}>
      {children}
    </section>
  );
}

function DestinationCard({ seed, title, desc, tag }: { seed: string, title: string, desc: string, tag: string }) {
  return (
    <div className="group cursor-pointer">
      <div className="overflow-hidden rounded-sm mb-4 relative border border-border/50">
        <img src={`https://picsum.photos/seed/thailand-${seed}/600/400`} alt={title} className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
        <div className="absolute inset-0 bg-brand-deep/20 group-hover:bg-transparent transition-colors duration-500" />
        <div className="absolute top-4 left-4">
          <span className="bg-brand-deep/80 backdrop-blur-sm border border-brand-gold/20 text-brand-gold text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm">
            {tag}
          </span>
        </div>
      </div>
      <h3 className="font-serif text-2xl text-brand-sand mb-2 group-hover:text-brand-gold transition-colors">{title}</h3>
      <p className="text-muted-foreground text-sm font-light leading-relaxed">{desc}</p>
    </div>
  );
}

function ExperienceCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-card border border-border p-8 rounded-sm hover:border-brand-gold/30 transition-colors duration-300 text-center flex flex-col items-center">
      {icon}
      <h4 className="font-serif text-xl text-brand-sand mb-3">{title}</h4>
      <p className="text-muted-foreground text-xs leading-relaxed max-w-[200px]">{desc}</p>
    </div>
  );
}