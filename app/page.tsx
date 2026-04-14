'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Shirt, Briefcase, Printer, BookOpen,
  Eye, Target, Zap, Phone, Mail, MapPin,
  ArrowRight, CheckCheck, Loader2,
  Menu, X, ImageOff, Trophy, Award, Gift
} from 'lucide-react';


const Instagram = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// DESIGN DECISIONS:
// Layout Energy: dense
// Depth Treatment: layered
// Divider Style: D-GRID
// Typography Personality: oversized

const brand = {
  name: "SOJ Digitals",
  tagline: "Precision Branding, Vibrant Impressions.",
  description: "Leading specialist in Sport/Streetwear, Digital Printing, and Corporate Souvenirs in Abeokuta, merging industrial precision with creative high-energy design.",
  industry: "Services",
  region: "Nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1714548474564-44012ae413c9?q=80&w=1920",
  products: [
    "https://images.unsplash.com/photo-1711636303881-d40f83c1a3ae?q=80&w=800",
    "https://images.unsplash.com/photo-1619824130478-2fb945b98ae1?q=80&w=800",
    "https://images.unsplash.com/photo-1757365225083-c1ff9e22dd14?q=80&w=800",
    "https://images.unsplash.com/photo-1582412137540-ca424965329e?q=80&w=800"
  ],
  gallery: [
    "https://images.unsplash.com/photo-1663657876166-03b3aabb5483?q=80&w=800",
    "https://images.unsplash.com/photo-1595516414141-1a188976c657?q=80&w=800",
    "https://images.unsplash.com/photo-1641628878413-5ef336e3a350?q=80&w=800",
    "https://images.unsplash.com/photo-1733655273515-3b22bac77a49?q=80&w=800",
    "https://images.unsplash.com/photo-1643186013832-50c0d398a964?q=80&w=800",
    "https://images.unsplash.com/photo-1757365226308-b9f95f997aa1?q=80&w=800"
  ]
};

const features = [
  { title: "Sport & Street Wears", description: "Cutting edge apparel branding using high-durability digital flex and sublimation techniques.", icon: <Shirt size={24} /> },
  { title: "Corporate Branding", description: "Unified visual identity solutions for modern brands looking to stand out in a crowded market.", icon: <Briefcase size={24} /> },
  { title: "Digital Printing", description: "Vibrant impressions delivered through state of the art large format machinery.", icon: <Printer size={24} /> },
  { title: "Creative Publishing", description: "Full-cycle book and journal production from layout design to high-quality binding.", icon: <BookOpen size={24} /> }
];

const products = [
  { name: "Custom Sports Jersey", description: "Professional grade moisture-wicking fabric with precision sublimation.", price: "₦15,500" },
  { name: "Crystal Awards & Medals", description: "Premium laser-engraved crystal awards for corporate excellence.", price: "₦25,000" },
  { name: "Premium Souvenir Packs", description: "Curated gift sets including branded bags, bottles, and tech accessories.", price: "₦12,500" },
  { name: "Corporate Stationery", description: "High-fidelity digital printing for letterheads and cards.", price: "₦8,000" }
];

const stats = [
  { number: "50,000+", label: "Impressions", icon: <Eye size={20} /> },
  { number: "500+", label: "Brands Transformed", icon: <Target size={20} /> },
  { number: "24hr", label: "Express Delivery", icon: <Zap size={20} /> }
];

const testimonials = [
  { name: "Olumide Adeyemi", text: "The jerseys for our inter-house sports were the best in years. The colors are incredibly vibrant.", role: "Games Master, Lisabi Grammar School" },
  { name: "Fola Soyinka", text: "SOJ Digitals transformed our corporate souvenirs. The crystal awards were the highlight of our annual gala.", role: "Operations Manager, Abeokuta Heights" },
  { name: "Tunde Bakare", text: "Needed 200 branded shirts in 24 hours and they delivered perfectly. The digital print quality is the best.", role: "CEO, Egba Ventures" }
];

const useScrollReveal = <T extends HTMLElement>(threshold = 0.1) => {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current as unknown as HTMLElement);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-primary/60 to-accent/10 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroReveal = useScrollReveal<HTMLDivElement>();
  const featuresReveal = useScrollReveal<HTMLElement>();
  const aboutReveal = useScrollReveal<HTMLElement>();
  const galleryReveal = useScrollReveal<HTMLElement>();
  const productsReveal = useScrollReveal<HTMLElement>();
  const testimonialsReveal = useScrollReveal<HTMLElement>();
  const contactReveal = useScrollReveal<HTMLElement>();

  return (
    <main className="relative bg-primary">
      {/* HEADER */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-xl shadow-2xl py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent flex items-center justify-center font-black text-primary rounded-lg text-xl tracking-tighter">SD</div>
            <span className="font-heading font-black text-2xl tracking-tighter text-white">SOJ<span className="text-accent">DIGITALS</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Gallery', 'Products', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-accent font-medium transition-colors text-sm uppercase tracking-widest">{link}</a>
            ))}
            <a href="#contact" className="bg-accent text-primary px-6 py-2.5 font-bold rounded-full hover:scale-105 transition-all text-sm">
              Start Project
            </a>
          </div>
          <button onClick={() => setMenuOpen(true)} className="md:hidden text-white"><Menu size={28} /></button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 z-[60] bg-primary transition-transform duration-500 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-white/10">
          <span className="font-heading font-black text-2xl text-white">SOJ<span className="text-accent">DIGITALS</span></span>
          <button onClick={() => setMenuOpen(false)} className="text-white"><X size={32} /></button>
        </div>
        <div className="flex flex-col gap-8 p-10">
          {['Services', 'Gallery', 'Products', 'Contact'].map(link => (
            <a key={link} onClick={() => setMenuOpen(false)} href={`#${link.toLowerCase()}`} className="text-4xl font-heading font-black text-white hover:text-accent uppercase tracking-tighter">{link}</a>
          ))}
          <a onClick={() => setMenuOpen(false)} href="#contact" className="bg-accent text-primary w-full py-5 text-center font-black text-xl rounded-2xl mt-4">Start Project</a>
        </div>
      </div>

      {/* HERO SECTION (HR-B) */}
      <section id="home" className="min-h-screen relative flex items-center pt-32 pb-24 px-6 md:px-16 overflow-hidden">
        <SafeImage src={IMAGES.hero} alt={brand.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/20 to-transparent" />
        <div className={`relative z-10 max-w-5xl transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} ref={heroReveal.ref}>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter">
            TRANSFORMING IDEAS INTO <br className="hidden md:block" /><span className="text-accent">VIBRANT</span> REALITY.
          </h1>
          <p className="text-white/60 mt-8 text-xl max-w-xl leading-relaxed font-medium">
            The creative hub for precision branding and digital excellence in Abeokuta. Sharp delivery, nationwide.
          </p>
          <div className="flex gap-4 mt-12">
            <a href="#contact" className="bg-accent text-primary px-10 py-5 font-black text-lg
              hover:brightness-110 transition rounded-full flex items-center gap-2 group">
              Start Your Project <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION (F-BENTO) */}
      <section id="services" ref={featuresReveal.ref} className="py-28 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="font-heading text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">THE ECOSYSTEM</h2>
              <p className="text-accent font-mono text-sm tracking-[0.4em] uppercase mt-4">Multi-dimensional branding</p>
            </div>
            <p className="text-white/40 max-w-sm text-lg">Comprehensive branding solutions for every dimension of your business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`md:col-span-2 bg-accent/10 rounded-[2.5rem] p-12 border border-accent/20
              hover:border-accent/40 transition-all duration-500 flex flex-col justify-between group min-h-[400px] relative overflow-hidden ${featuresReveal.isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] rounded-full" />
              <div className="w-20 h-20 rounded-3xl bg-accent text-primary flex items-center justify-center relative z-10 shadow-2xl group-hover:rotate-6 transition-transform">
                <Shirt size={40} strokeWidth={2.5} />
              </div>
              <div className="relative z-10">
                <h3 className="font-heading text-4xl md:text-5xl font-black text-white leading-none tracking-tighter">{features[0].title}</h3>
                <p className="text-white/50 mt-4 text-xl max-w-md">{features[0].description}</p>
              </div>
            </div>

            <div className={`space-y-6 flex flex-col ${featuresReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`} style={{ transitionDelay: '300ms' }}>
              {features.slice(1, 3).map((f, i) => (
                <div key={i} className="flex-1 bg-white/5 rounded-[2rem] p-8 border border-white/8 hover:bg-white/8 transition-all group">
                  <div className="text-accent mb-6 group-hover:scale-110 transition-transform origin-left">{f.icon}</div>
                  <h3 className="font-heading text-2xl font-black text-white tracking-tight">{f.title}</h3>
                  <p className="text-white/40 text-sm mt-2 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION + STATS (V3/V9) */}
      <section id="about" ref={aboutReveal.ref} className="py-28 px-6 bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-5xl md:text-6xl font-black text-white leading-none tracking-tighter mb-8">
              THE CREATIVE <br /><span className="text-gradient">HUB</span>
            </h2>
            <p className="text-white/60 text-xl leading-relaxed mb-10">
              Based in the heart of Abeokuta, SOJ Digitals represents the intersection of industrial precision and creative flair. We have built a reputation for excellence by delivering 24-hour express branding without compromising on the vibrant quality that defines our work.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-white/10">
              {stats.map((s, i) => (
                <div key={i} className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                  <div className="text-accent mb-3">{s.icon}</div>
                  <p className="font-heading text-4xl font-black text-white tracking-tight">{s.number}</p>
                  <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`relative aspect-square rounded-[3rem] overflow-hidden transition-all duration-1000 delay-300 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <SafeImage src={IMAGES.gallery[2]} alt="Workshop" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-accent/20 mix-blend-overlay" />
          </div>
        </div>
      </section>

      {/* GALLERY MASONRY */}
      <section id="gallery" ref={galleryReveal.ref} className="py-28 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-6xl font-black text-white tracking-tighter">THE SHOWCASE</h2>
            <p className="text-white/40 mt-4 text-xl">A glimpse into our world of multi-dimensional branding.</p>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {IMAGES.gallery.map((src, i) => (
              <div key={i} className={`break-inside-avoid group relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 ${galleryReveal.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <SafeImage src={src} alt={`Work ${i + 1}`} width={600} height={400} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary">
                    <CheckCheck size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS HORIZONTAL (P-HORIZONTAL) */}
      <section id="products" ref={productsReveal.ref} className="py-28 bg-primary">
        <div className="px-6 max-w-7xl mx-auto mb-16">
          <div className="flex items-end justify-between">
            <h2 className="font-heading text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">SIGNATURE <span className="text-accent">PRODUCTS</span></h2>
            <div className="hidden md:flex gap-2 mb-4">
              <div className="w-12 h-1 bg-accent/20" />
              <div className="w-12 h-1 bg-accent" />
            </div>
          </div>
        </div>
        <div className="flex gap-8 overflow-x-auto pb-12 px-6 snap-x snap-mandatory scrollbar-hide">
          {products.map((p, i) => (
            <div key={i} className={`snap-start shrink-0 w-[320px] md:w-[450px] group transition-all duration-700 ${productsReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="relative h-[450px] rounded-[2.5rem] overflow-hidden mb-6 shadow-2xl">
                <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <span className="bg-accent text-primary font-black text-2xl px-6 py-2 rounded-full shadow-xl">{p.price}</span>
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:bg-accent group-hover:text-primary transition-colors">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </div>
              <h3 className="font-heading text-3xl font-black text-white tracking-tight">{p.name}</h3>
              <p className="text-white/40 mt-3 text-lg leading-relaxed line-clamp-2">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SLIDER (T-SLIDER) */}
      <section id="testimonials" ref={testimonialsReveal.ref} className="py-28 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <h2 className="font-heading text-4xl md:text-6xl font-black text-white tracking-tighter text-center uppercase">CLIENT <span className="text-accent">FEEDBACK</span></h2>
        </div>
        <div className="w-full overflow-hidden">
          <div className="flex w-[200%] gap-6 animate-slide-left hover:[animation-play-state:paused]">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="w-80 md:w-[450px] shrink-0 bg-primary/50 border border-white/10 rounded-[2.5rem] p-10 flex flex-col justify-between">
                <div>
                  <div className="flex gap-2 mb-8">
                    {[1, 2, 3, 4, 5].map(n => <div key={n} className="w-3 h-3 rounded-full bg-accent" />)}
                  </div>
                  <p className="text-white/80 text-xl leading-relaxed font-medium italic">&ldquo;{t.text}&rdquo;</p>
                </div>
                <div className="flex items-center gap-4 border-t border-white/10 pt-8 mt-10">
                  <div className="w-14 h-14 rounded-2xl bg-accent text-primary flex items-center justify-center font-black text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-heading font-black text-white text-lg tracking-tight">{t.name}</p>
                    <p className="text-accent text-sm font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION (C4) */}
      <section id="contact" ref={contactReveal.ref} className="py-32 px-6 bg-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,0,0,0.1),transparent)]" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className={`transition-all duration-1000 ${contactReveal.isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
            <h2 className="font-heading text-[10vw] md:text-6xl lg:text-7xl font-black text-primary leading-[0.9] tracking-tighter mb-12 uppercase">
              START YOUR <br />TRANSFORMATION.
            </h2>
            <div className="space-y-8 border-l-[6px] border-primary/20 pl-10">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 bg-primary text-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"><Instagram size={24} /></div>
                <p className="text-primary text-2xl font-black tracking-tight">@soj_digitals</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary text-accent rounded-xl flex items-center justify-center"><MapPin size={24} /></div>
                <p className="text-primary text-2xl font-black tracking-tight">Abeokuta, Ogun State</p>
              </div>
            </div>
          </div>

          <div className={`w-full max-w-xl ml-auto transition-all duration-1000 delay-300 ${contactReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-accent flex items-center justify-center font-black text-primary rounded-lg text-xl">SD</div>
                <span className="font-heading font-black text-3xl text-white tracking-tighter">SOJ<span className="text-accent">DIGITALS</span></span>
              </div>
              <p className="text-white/40 text-xl max-w-sm leading-relaxed mb-8">
                The intersection of industrial precision and creative high-energy design in the heart of Abeokuta.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/soj_digitals" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-accent hover:border-accent transition-all">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-heading font-bold text-white uppercase tracking-widest text-sm mb-8">Navigation</h4>
              <ul className="space-y-4">
                {['Home', 'Services', 'Gallery', 'Products', 'Contact'].map(l => (
                  <li key={l}><a href={`#${l.toLowerCase()}`} className="text-white/40 hover:text-white transition-colors text-lg">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold text-white uppercase tracking-widest text-sm mb-8">Legal</h4>
              <ul className="space-y-4">
                {['Terms of Service', 'Privacy Policy', 'Shipping Info'].map(l => (
                  <li key={l}><a href="#" className="text-white/40 hover:text-white transition-colors text-lg">{l}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-sm font-medium">
            <p>&copy; {new Date().getFullYear()} SOJ Digitals. All rights reserved.</p>
            <p className="uppercase tracking-[0.2em]">Crafted for Excellence in Abeokuta</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-primary rounded-[3rem] shadow-2xl relative overflow-hidden min-h-[500px]">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50" />
        <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mb-8 relative z-10 animate-bounce">
          <CheckCheck size={48} className="text-primary" />
        </div>
        <h3 className="font-heading text-4xl font-black text-white mb-4 relative z-10 tracking-tight">MESSAGE SENT</h3>
        <p className="text-white/60 max-w-xs text-lg relative z-10 leading-relaxed">Thank you for choosing SOJ Digitals. We will respond to your inquiry within 2 hours.</p>
        <button onClick={() => setSent(false)} className="mt-10 text-accent font-bold uppercase tracking-widest text-sm hover:underline">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-primary p-10 md:p-14 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="font-heading text-3xl font-black text-white mb-10 tracking-tight">SEND AN INQUIRY</h3>
        <div className="space-y-6">
          {(['name', 'email', 'phone'] as const).map(field => (
            <div key={field} className="relative group">
              <input
                type={field === 'email' ? 'email' : 'text'}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                required={field !== 'phone'}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 text-lg outline-none transition-all duration-300 focus:bg-white/10 focus:border-accent focus:ring-1 focus:ring-accent group-hover:border-white/20"
              />
            </div>
          ))}
          <div className="relative group">
            <textarea rows={4} placeholder="Your message"
              value={form.message}
              onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/20 text-lg outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-accent focus:ring-1 focus:ring-accent group-hover:border-white/20"
            />
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-10 bg-accent text-primary py-6 rounded-2xl font-black text-xl hover:brightness-110 hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-3 group">
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin" size={24} /> Processing...
            </span>
          ) : (
            <>
              Send Message <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}