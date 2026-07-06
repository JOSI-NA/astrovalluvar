"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { Languages, Menu, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type NavbarProps = {
  children?: ReactNode;
};

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#services" },
  { label: "Services", href: "#astrology-services" },
  { label: "Reviews", href: "#testimonials" },
  { label: "YouTube", href: "#youtube" },
  { label: "Contact", href: "#contact" },
];

function LogoMark() {
  return (
    <a href="#hero" className="group flex items-center" aria-label={`${site.name} home`}>
      <div className="relative h-[70px] w-[196px] sm:w-[238px] xl:h-[76px]">
        <Image
          src="/logo/VALLUVAR ASTROLOGY CENTER logo.webp"
          alt="Valluvar Astrology Centre"
          fill
          sizes="(min-width: 1280px) 238px, (min-width: 640px) 238px, 196px"
          className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.01]"
        />
      </div>
    </a>
  );
}

export function Navbar({ children }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      aria-label="Site navbar"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        isScrolled || isMenuOpen ? "bg-black shadow-[0_10px_30px_rgba(0,0,0,0.35)]" : "bg-transparent",
      )}
    >
      <Container className="flex h-[86px] items-center justify-between border-b border-[#bf953f]/35 xl:h-[92px]">
        <LogoMark />
        <nav className="hidden h-full items-center justify-center gap-9 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative flex h-full items-center px-1 text-[18px] font-semibold text-white transition-colors duration-300 hover:text-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#bf953f] after:to-[#fcf6ba] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex h-full items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="hidden h-12 rounded-[4px] border-[#bf953f]/70 bg-black/20 px-4 text-[17px] font-semibold text-[#fcf6ba] transition-all hover:border-[#bf953f] hover:bg-[#bf953f]/10 lg:inline-flex"
          >
            <Languages className="mr-2 size-4 text-[#bf953f]" />
            EN
          </Button>
          <a
            href={site.phoneHref}
            className="hidden h-12 items-center justify-center whitespace-nowrap rounded-[4px] border border-[#bf953f]/70 bg-black/20 px-5 text-[17px] font-semibold tracking-wide text-[#ffe39a] transition-all duration-300 hover:border-[#bf953f] hover:bg-[#bf953f]/10 md:inline-flex"
          >
            <Phone className="mr-2 size-4 text-[#bf953f]" />
            {site.phone}
          </a>
          <a
            href={site.whatsappHref}
            aria-label="Open WhatsApp consultation"
            className="inline-flex h-12 items-center justify-center rounded-[4px] border border-[#25D366]/70 bg-black/20 px-4 text-[17px] font-semibold tracking-wide text-[#25d366] transition-all duration-300 hover:bg-[#25D366] hover:text-white"
          >
            <MessageCircle className="mr-2 size-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <Button
            variant="ghost"
            size="sm"
            className="h-11 rounded-[4px] px-3 text-white lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((value) => !value)}
          >
            <Menu className="size-5" />
          </Button>
        </div>
      </Container>
      <div
        id="mobile-navigation"
        className={cn(
          "border-b border-[#bf953f]/25 bg-black/95 px-4 transition-all duration-300 lg:hidden",
          isMenuOpen ? "max-h-96 py-4 opacity-100" : "max-h-0 overflow-hidden py-0 opacity-0",
        )}
      >
        <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-[6px] border border-[#bf953f]/20 px-4 py-3 text-base font-semibold text-white transition hover:border-[#bf953f]/60 hover:bg-[#bf953f]/10 hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      {children}
    </header>
  );
}
