import Image from "next/image";
import {
  Baby,
  BadgeHelp,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronRight,
  Clock3,
  Compass,
  Flame,
  Grid2X2,
  HandCoins,
  Heart,
  HeartHandshake,
  HeartPulse,
  House,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  Target,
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
import { Card } from "@/components/ui/card";
import { site } from "@/lib/site";
import { services, type ServiceItem } from "@/lib/services";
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

const promiseItems = [
  { icon: UserRound, title: "100% Personal Consultation", text: "No AI. No software. Only personal analysis." },
  { icon: Phone, title: "Phone / WhatsApp / In-Person", text: "Choose the consultation mode you prefer." },
  { icon: ShieldCheck, title: "Confidential & Trusted", text: "Your details are handled with care." },
  { icon: Leaf, title: "Simple Remedies", text: "Practical guidance for better results." },
];

const heroStats = [
  { icon: Star, value: "25+", label: "ஆண்டுகள் அனுபவம்" },
  { icon: UsersRound, value: "5000+", label: "மகிழ்ச்சியான வாடிக்கையாளர்கள்" },
  { icon: UserRound, value: "100%", label: "தனிப்பட்ட கவனிப்பு" },
  { icon: MessageCircle, value: "தமிழ் & English", label: "ஆலோசனை" },
];

const featureStripItems = [
  { icon: UserRound, title: "Personal Horoscope", text: "தனிப்பட்ட ஜாதகம்" },
  { icon: Target, title: "Accurate Prediction", text: "துல்லியமான கணிப்பு" },
  { icon: Flame, title: "Traditional Astrology", text: "பாரம்பரிய ஜோதிடம்" },
  { icon: MessageCircle, title: "Tamil & English Consultation", text: "தமிழ் & English ஆலோசனை" },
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
      <Navbar />

      <HeroSection>
        <div className="relative isolate flex h-[100svh] min-h-[760px] overflow-hidden bg-[#030403] pt-[86px] sm:min-h-[820px] lg:h-screen lg:min-h-[720px] lg:pt-[92px]">
          <div className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_68%_34%,rgba(201,163,74,0.24),transparent_27%),radial-gradient(circle_at_16%_44%,rgba(255,227,154,0.12),transparent_24%),linear-gradient(115deg,#050605_0%,#070806_42%,#010101_100%)]" />
          <div className="absolute inset-y-[12%] left-[41%] -z-20 hidden w-[18%] opacity-35 lg:block">
            <div className="absolute bottom-0 h-[74%] w-full border-x border-[#c9a34a]/30 bg-[linear-gradient(180deg,transparent,#c9a34a12)] [clip-path:polygon(50%_0,61%_10%,61%_18%,70%_18%,70%_27%,78%_27%,78%_100%,22%_100%,22%_27%,30%_27%,30%_18%,39%_18%,39%_10%)]" />
            <div className="absolute bottom-[26%] left-[27%] h-[34%] w-[46%] border-x border-[#f6d37a]/20" />
          </div>
          <div className="absolute right-[-17rem] top-[6rem] -z-10 size-[42rem] rounded-full border border-[#bf953f]/25 bg-[repeating-conic-gradient(from_8deg,rgba(201,163,74,0.28)_0deg,rgba(201,163,74,0.28)_2deg,transparent_2deg,transparent_30deg)] opacity-60 blur-[0.2px] sm:right-[-12rem] lg:right-[4%] lg:top-[13%] lg:size-[48rem]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-b from-transparent via-[#070707]/76 to-[#070707]" />

          <Container className="grid flex-1 items-center gap-2 pb-3 pt-3 sm:gap-4 sm:pb-5 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-0 lg:pt-0">
            <div className="relative z-20 max-w-3xl text-center lg:text-left">
              <p className="mb-1 text-[clamp(0.95rem,2.8vw,1.7rem)] font-semibold leading-snug text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.9)] sm:mb-3">
                உங்கள் வாழ்க்கைக்கு வழிகாட்டும் <span className="text-[#f3bf3d]">துல்லிய ஜோதிடம்</span>
              </p>
              <h1 className="gold-text-gradient text-[clamp(2.15rem,9.4vw,5.6rem)] font-bold leading-[1.02] tracking-normal drop-shadow-[0_8px_28px_rgba(0,0,0,0.9)] sm:text-[clamp(2.6rem,8vw,5.6rem)] lg:text-[4.45rem] xl:text-[5rem]">
                <span className="whitespace-nowrap">கோவி ருத்ரா</span>
                <br />
                <span className="whitespace-nowrap">செல்வா சுவாமி</span>
              </h1>
              <div className="mx-auto my-2 h-px w-48 bg-gradient-to-r from-transparent via-[#f4c764] to-transparent sm:my-3 sm:w-56 lg:mx-0 lg:my-5" />
              <p className="mx-auto max-w-2xl text-[0.82rem] leading-5 text-white/84 sm:text-base sm:leading-6 lg:mx-0 lg:text-[1.08rem] lg:leading-8">
                திருமணம், கல்வி, வேலை, தொழில், சொத்து, நலம் மற்றும் செல்வ வளர்ச்சிக்கான துல்லியமான ஜோதிட ஆலோசனை.
              </p>
              <div className="mt-3 grid gap-2 sm:mx-auto sm:max-w-xl sm:grid-cols-2 sm:gap-3 lg:mx-0 lg:mt-5">
                <a
                  href="#contact"
                  aria-label="Book appointment by scrolling to contact section"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-gradient-to-r from-[#d89514] via-[#f4c764] to-[#d99a1c] px-5 py-2.5 text-sm font-bold text-[#120b02] shadow-[0_12px_30px_rgba(201,143,22,0.24)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcf6ba] sm:min-h-12 sm:py-3 sm:text-base"
                >
                  <CalendarDays className="size-5" />
                  ஆலோசனை முன்பதிவு
                </a>
                <a
                  href={site.whatsappHref}
                  aria-label="Open WhatsApp consultation"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[6px] border border-[#25D366]/80 bg-[#053d1d]/90 px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(37,211,102,0.16)] transition hover:bg-[#0a6b35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:min-h-12 sm:py-3 sm:text-base"
                >
                  <MessageCircle className="size-5" />
                  WhatsApp மூலம் ஆலோசனை
                </a>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:mx-auto sm:max-w-xl sm:gap-2 lg:mx-0 lg:mt-5 lg:grid-cols-4 lg:gap-0">
                {heroStats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="border-[#bf953f]/35 bg-black/28 p-2 text-center first:rounded-l-[8px] last:rounded-r-[8px] sm:p-3 lg:border-r lg:last:border-r-0">
                    <Icon className="mx-auto mb-1 size-4 text-[#f3bf3d] sm:mb-1.5 sm:size-7" strokeWidth={1.7} />
                    <p className="font-heading text-base font-bold leading-none text-[#ffd86d] sm:text-2xl">{value}</p>
                    <p className="mt-1 text-[0.62rem] leading-3 text-white/78 sm:text-xs sm:leading-4">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mx-auto h-[24svh] min-h-[184px] w-full max-w-[430px] sm:h-[32svh] sm:min-h-[250px] sm:max-w-[620px] lg:h-[calc(100vh-116px)] lg:min-h-[560px] lg:max-w-none">
              <div className="absolute left-[8%] top-[4%] h-[82%] w-[64%] rounded-[8px] border-[10px] border-[#b9851e] bg-[#100a04] shadow-[0_24px_80px_rgba(0,0,0,0.74),0_0_46px_rgba(201,163,74,0.22)] sm:left-[16%] sm:w-[56%] lg:left-[6%] lg:top-[9%] lg:h-[74%] lg:w-[54%]">
                <div className="absolute inset-[-16px] -z-10 rounded-[10px] border border-[#f6d37a]/55" />
                <Image
                  src="/images/guru-restored-heritage.png"
                  alt="Restored heritage portrait of the guru in an antique gold temple frame"
                  fill
                  priority
                  sizes="(min-width: 1024px) 34vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute bottom-[1%] right-[3%] h-[78%] w-[45%] overflow-hidden rounded-t-[42%] border border-[#f6d37a]/25 bg-[#050505] shadow-[0_26px_70px_rgba(0,0,0,0.78),-18px_0_44px_rgba(236,183,73,0.18)] sm:right-[7%] sm:w-[38%] lg:bottom-0 lg:right-[2%] lg:h-[68%] lg:w-[34%]">
                <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_24%_18%,rgba(255,228,173,0.26),transparent_28%),linear-gradient(90deg,rgba(244,199,100,0.22),transparent_34%)] mix-blend-screen" />
                <Image
                  src="/images/govi-ruthra-selva-swamy.jpeg"
                  alt="Govi Ruthra Selva Swamy"
                  fill
                  priority
                  sizes="(min-width: 1024px) 26vw, 44vw"
                  className="object-cover object-[50%_18%] brightness-90 contrast-110 saturate-110"
                />
              </div>
              <div className="absolute bottom-[3%] left-[6%] hidden h-20 w-44 rounded-full bg-[#f4c764]/20 blur-3xl sm:block" />
              <div className="absolute bottom-[7%] left-[4%] h-12 w-12 rounded-full border border-[#f4c764]/35 bg-[#f3bf3d]/10 blur-sm lg:h-16 lg:w-16" />
            </div>
          </Container>
        </div>
      </HeroSection>

      <section id="services" className="border-y border-[#7b5516]/55 bg-gradient-to-r from-[#8c5e16] via-[#f4c764] to-[#9b6817] py-3 text-[#100b04]">
        <Container>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {featureStripItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center justify-center gap-3 rounded-[8px] border border-[#5e3d0b]/25 bg-[#fff0bd]/32 px-3 py-3 text-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#111] text-[#f4c764]">
                  <Icon className="size-6" strokeWidth={1.7} />
                </span>
                <span className="min-w-0 text-left">
                  <span className="block text-sm font-bold leading-tight">{title}</span>
                  <span className="mt-1 block text-xs font-semibold leading-tight text-[#3a2606]">{text}</span>
                </span>
              </div>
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
