import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import videoSrc from "@assets/video_1779921598551.mp4";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-background">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-[#08151a] via-[#08151a]/60 to-transparent z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,168,67,0.15)_0%,transparent_60%)] z-10 mix-blend-screen" />

      <div className="relative z-20 h-full flex flex-col">
        <Navigation variant="fixed" />

        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto w-full">
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-sand tracking-tight leading-[1.1] mb-6"
          >
            Where <span className="font-serif italic text-brand-gold">Paradise</span> Finds You
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground font-sans max-w-2xl font-light tracking-wide mb-10"
          >
            A cinematic journey through the Land of Smiles. Uncover hidden beaches, ancient temples, and an unhurried elegance that lingers long after you return.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link href="/gallery" className="bg-brand-gold text-brand-deep px-8 py-3.5 rounded-sm uppercase tracking-widest text-xs font-semibold shadow-[0_0_20px_rgba(212,168,67,0.2)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(212,168,67,0.3)] transition-all duration-300">
              Begin Journey
            </Link>
            <Link href="/gallery" className="text-brand-sand px-8 py-3.5 uppercase tracking-widest text-xs font-semibold border-b border-transparent hover:border-brand-gold transition-colors duration-300">
              Explore Gallery
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-muted-foreground text-xs uppercase tracking-widest font-sans">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold/50 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
          className="absolute bottom-8 right-8 hidden lg:flex flex-col gap-3 items-end"
        >
          <StatPill text="1,430 Islands to Explore" />
          <StatPill text="35°C Summer Warmth" />
          <StatPill text="∞ Memories Made" />
        </motion.div>
      </div>
    </div>
  );
}

function StatPill({ text }: { text: string }) {
  return (
    <div className="backdrop-blur-md bg-card/40 border border-border px-4 py-2 rounded-full text-xs font-sans tracking-wide text-brand-sand shadow-lg">
      {text}
    </div>
  );
}