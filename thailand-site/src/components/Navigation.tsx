import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

interface NavigationProps {
  variant: 'fixed' | 'sticky';
  showBack?: boolean;
}

export default function Navigation({ variant, showBack }: NavigationProps) {
  const isFixed = variant === 'fixed';
  
  return (
    <nav className={`w-full z-50 ${isFixed ? 'absolute top-0 left-0' : 'sticky top-0 bg-background/90 backdrop-blur-md border-b border-border'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex-1 flex items-center justify-start">
            {showBack && (
              <Link href="/" className="text-muted-foreground hover:text-brand-gold transition-colors flex items-center gap-2 text-sm uppercase tracking-widest">
                <ArrowLeft className="w-4 h-4" /> Back
              </Link>
            )}
          </div>
          
          <Link href="/" className="flex-shrink-0 flex items-center justify-center flex-col leading-none hover:opacity-80 transition-opacity">
            <span className="font-serif italic text-brand-gold text-2xl md:text-3xl -mb-1">Amazing</span>
            <span className="font-serif text-brand-sand text-3xl md:text-4xl">Thailand</span>
          </Link>

          <div className="flex-1 flex items-center justify-end">
            <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-sans font-light">
              <Link href="/gallery" className="text-brand-sand hover:text-brand-gold transition-colors">Destinations</Link>
              <Link href="/gallery" className="text-brand-sand hover:text-brand-gold transition-colors">Experiences</Link>
              <Link href="/gallery" className="text-brand-sand hover:text-brand-gold transition-colors">Gallery</Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}