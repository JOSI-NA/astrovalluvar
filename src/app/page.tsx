import Image from "next/image";
import {
  Baby,
  BadgeHelp,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChevronRight,
  Clock3,
  Compass,
  Grid2X2,
  HandCoins,
  Heart,
  HeartHandshake,
  HeartPulse,
  House,
  Languages,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { AnimatedReveal } from "@/components/home/AnimatedReveal";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/navbar/Navbar";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { ServicesSection } from "@/components/sections/services/ServicesSection";
import { YoutubeSection } from "@/components/sections/youtube/YoutubeSection";
import { TestimonialsSection } from "@/components/sections/testimonials/TestimonialsSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { FooterSection } from "@/components/sections/footer/FooterSection";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/lib/site";
import { quickServices, services, type ServiceItem } from "@/lib/services";
import { testimonials } from "@/lib/testimonials";
import { youtubeVideos } from "@/lib/youtube";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Baby,
  BadgeHelp,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Compass,
  Grid2X2,
  HandCoins,
  Heart,
  HeartHandshake,
  HeartPulse,
  House,
  Plane,
  SunMedium,
  UsersRound,
};

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#services" },
  { label: "Services", href: "#astrology-services" },
  { label: "Reviews", href: "#testimonials" },
  { label: "YouTube", href: "#youtube" },
  { label: "Contact", href: "#contact" },
];

const promiseItems = [
  { icon: UserRound, title: "100% Personal Consultation", text: "No AI. No software. Only personal analysis." },
  { icon: Phone, title: "Phone / WhatsApp / In-Person", text: "Choose the consultation mode you prefer." },
  { icon: ShieldCheck, title: "Confidential & Trusted", text: "Your details are handled with care." },
  { icon: Leaf, title: "Simple Remedies", text: "Practical guidance for better results." },
];

function SectionHeading({
  kicker,
  title,
  action,
}: {
  kicker?: string;
  title: string;
  action?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
      <div>
        {kicker ? <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary">{kicker}</p> : null}
        <h2 className="text-2xl font-semibold text-foreground sm:text-3xl lg:text-4xl">{title}</h2>
      </div>
      {action ? (
        <a
          href="#contact"
          className="hidden rounded-[8px] border border-primary/60 px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground sm:inline-flex"
        >
          {action}
        </a>
      ) : null}
    </div>
  );
}

function LogoMark() {
  return (
    <a href="#hero" className="group flex items-center" aria-label={`${site.name} home`}>
      <div className="relative h-16 w-[180px] sm:w-[220px]">
        <Image
          src="/logo/VALLUVAR ASTROLOGY CENTER logo.webp"
          alt="Valluvar Astrology Centre"
          fill
          sizes="(min-width: 640px) 220px, 180px"
          className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </div>
    </a>
  );
}

function ServiceTile({ item, dense = false }: { item: ServiceItem; dense?: boolean }) {
  const Icon = iconMap[item.icon] ?? Sparkles;

  return (
    <Card
      className={cn(
        "group rounded-[8px] border-primary/20 bg-[#0c1110]/72 p-4 shadow-none transition duration-300 hover:-translate-y-1 hover:border-primary/70 hover:bg-primary/10",
        dense ? "min-h-28 text-center" : "min-h-24",
      )}
    >
      <div className={cn("flex gap-3", dense && "flex-col items-center justify-center")}>
        <Icon className="size-8 shrink-0 text-primary transition group-hover:scale-110" strokeWidth={1.6} />
        <div>
          <h3 className={cn("font-semibold text-foreground", dense ? "text-sm" : "text-base")}>{item.title}</h3>
          <p className={cn("mt-1 text-muted-foreground", dense ? "hidden text-xs md:block" : "text-xs sm:text-sm")}>
            {item.description}
          </p>
        </div>
      </div>
    </Card>
  );
}

function VideoCard({ video }: { video: (typeof youtubeVideos)[number] }) {
  return (
    <a href={video.url} className="group block" target="_blank" rel="noreferrer">
      <div className="relative aspect-video overflow-hidden rounded-[8px] border border-primary/25 bg-[#140d06]">
        <Image
          src="/images/govi-ruthra-selva-swamy.jpeg"
          alt={video.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw"
          className="object-cover opacity-70 transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,8,2,0.98),rgba(70,35,5,0.76)_44%,rgba(4,5,7,0.22))]" />
        <div className="absolute left-3 top-3">
          <p className="font-heading text-3xl font-bold text-primary">2026</p>
          <p className="mt-1 max-w-36 text-sm font-semibold leading-tight text-white">{video.title}</p>
        </div>
        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold text-white">
          {video.duration}
        </span>
        <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-primary text-primary-foreground shadow-luxury">
          <Play className="ml-0.5 size-4 fill-current" />
        </span>
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-snug text-foreground">{video.title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        {video.views} - {video.age}
      </p>
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-background">
      <Navbar>
        <Container className="flex h-[85px] items-center justify-between border-b border-[#bf953f]/35">
          <LogoMark />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-[17px] font-semibold text-white transition-colors duration-300 hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#bf953f] after:to-[#fcf6ba] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="hidden h-12 rounded-[4px] border-[#bf953f]/70 bg-black/20 px-4 text-[17px] font-semibold text-[#fcf6ba] transition-all hover:border-[#bf953f] hover:bg-[#bf953f]/10 sm:inline-flex"
            >
              <Languages className="mr-2 size-4 text-[#bf953f]" />
              EN
            </Button>
            <a
              href={site.phoneHref}
              className="hidden h-12 items-center justify-center rounded-[4px] border border-[#bf953f]/70 bg-black/20 px-5 text-[17px] font-semibold tracking-wide text-[#ffe39a] transition-all duration-300 hover:border-[#bf953f] hover:bg-[#bf953f]/10 md:inline-flex"
            >
              <Phone className="mr-2 size-4 text-[#bf953f]" />
              {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              className="inline-flex h-12 items-center justify-center rounded-[4px] border border-[#25D366]/70 bg-black/20 px-4 text-[17px] font-semibold tracking-wide text-[#25d366] transition-all duration-300 hover:bg-[#25D366] hover:text-white"
            >
              <MessageCircle className="mr-2 size-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <Button variant="ghost" size="sm" className="h-11 rounded-[4px] px-3 text-white lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </div>
        </Container>
      </Navbar>

      <HeroSection>
        <div className="relative flex h-[560px] w-full items-center justify-center overflow-hidden bg-black sm:h-[700px] lg:h-[900px] xl:h-[920px]">
          <Image
            src="/images/home-hero-final.png"
            alt="Valluvar Astrology Centre hero banner"
            fill
            loading="lazy"
            sizes="100vw"
            className="object-contain object-center"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent via-[#070707]/50 to-[#070707]" />
        </div>
      </HeroSection>

      <section id="services" className="border-b border-primary/20 bg-[#070908] py-5">
        <Container>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {quickServices.map((item) => (
              <ServiceTile key={item.title} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <ServicesSection>
        <Container id="astrology-services" className="py-12 sm:py-16">
          <AnimatedReveal>
            <SectionHeading title="Our Astrology Services" action="View All Services" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {services.map((item) => (
                <ServiceTile key={item.title} item={item} dense />
              ))}
            </div>
          </AnimatedReveal>
        </Container>
      </ServicesSection>

      <TestimonialsSection>
        <Container className="py-12 sm:py-16">
          <AnimatedReveal>
            <SectionHeading kicker="What clients say" title="What Our Clients Say" action="View All Reviews" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((item) => (
                <Card key={item.name} className="rounded-[8px] border-primary/20 bg-[#0c1110]/78 p-5 shadow-none">
                  <div className="mb-4 flex text-primary" aria-label="5 star rating">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="min-h-28 text-sm leading-6 text-white/86">{item.quote}</p>
                  <p className="mt-5 font-semibold text-white">- {item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>
                </Card>
              ))}
            </div>
          </AnimatedReveal>
        </Container>
      </TestimonialsSection>

      <YoutubeSection>
        <Container className="py-12 sm:py-16">
          <AnimatedReveal>
            <SectionHeading title="Latest From YouTube" action="View All Videos" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {youtubeVideos.map((video) => (
                <VideoCard key={video.title} video={video} />
              ))}
            </div>
          </AnimatedReveal>
        </Container>
      </YoutubeSection>

      <section className="py-4">
        <Container>
          <div className="grid gap-4 rounded-[8px] border border-primary/20 bg-[linear-gradient(90deg,#10171a,#070908)] p-5 md:grid-cols-4">
            {promiseItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 border-primary/20 md:border-r md:last:border-r-0">
                <Icon className="mt-1 size-8 shrink-0 text-primary" strokeWidth={1.6} />
                <div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-white/68">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactSection>
        <Container className="py-10 sm:py-14">
          <AnimatedReveal>
            <SectionHeading title="Contact Us" />
            <div className="grid gap-4 lg:grid-cols-4">
              <Card className="rounded-[8px] border-primary/20 bg-[#0c1110]/78 p-5 shadow-none">
                <h3 className="mb-4 font-semibold text-primary">Call / WhatsApp</h3>
                <a href={site.phoneHref} className="mb-3 flex items-center gap-3 text-lg text-white">
                  <Phone className="size-5 text-primary" /> {site.phone}
                </a>
                <a href={site.whatsappHref} className="flex items-center gap-3 text-lg text-white">
                  <MessageCircle className="size-5 text-[#25D366]" /> {site.phone}
                </a>
              </Card>
              <Card className="rounded-[8px] border-primary/20 bg-[#0c1110]/78 p-5 shadow-none">
                <h3 className="mb-4 font-semibold text-primary">Office Address</h3>
                <p className="flex gap-3 text-sm leading-6 text-white/78">
                  <MapPin className="mt-1 size-5 shrink-0 text-primary" /> {site.address}
                </p>
                <a href="https://maps.google.com" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  View on Google Maps <ChevronRight className="size-4" />
                </a>
              </Card>
              <Card className="rounded-[8px] border-primary/20 bg-[#0c1110]/78 p-5 shadow-none">
                <h3 className="mb-4 font-semibold text-primary">Consultation Timing</h3>
                <p className="flex gap-3 text-sm leading-6 text-white/78">
                  <Clock3 className="mt-1 size-5 shrink-0 text-primary" />
                  <span>
                    9.00 AM - 1.00 PM
                    <br />
                    4.00 PM - 8.00 PM
                    <br />
                    (All Days)
                  </span>
                </p>
              </Card>
              <Card className="rounded-[8px] border-primary/20 bg-[#0c1110]/78 p-5 shadow-none">
                <h3 className="mb-4 font-semibold text-primary">Follow Us</h3>
                <div className="mb-4 flex gap-3">
                  <a href="#" className="grid size-11 place-items-center rounded-full bg-[#1877F2] text-white" aria-label="Facebook">
                    f
                  </a>
                  <a href="#" className="grid size-11 place-items-center rounded-full bg-[#FF0000] text-white" aria-label="YouTube">
                    <Play className="ml-0.5 size-5 fill-current" />
                  </a>
                  <a href="#" className="grid size-11 place-items-center rounded-full bg-[#E4405F] text-white" aria-label="Instagram">
                    <span className="text-sm font-bold">IG</span>
                  </a>
                </div>
                <a href={`mailto:${site.contactEmail}`} className="flex items-center gap-2 text-sm text-white/78">
                  <Mail className="size-4 text-primary" /> {site.contactEmail}
                </a>
              </Card>
            </div>
          </AnimatedReveal>
        </Container>
      </ContactSection>

      <FooterSection>
        <Container className="pb-6">
          <div className="flex flex-col gap-4 border-t border-primary/20 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright 2024 {site.name}. All Rights Reserved.</p>
            <div className="flex gap-5">
              <a href="#" className="transition hover:text-primary">
                Privacy Policy
              </a>
              <a href="#" className="transition hover:text-primary">
                Terms & Conditions
              </a>
            </div>
          </div>
        </Container>
      </FooterSection>
    </main>
  );
}
