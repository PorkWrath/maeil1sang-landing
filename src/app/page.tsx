"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Phone,
  Clock,
  Utensils,
  Truck,
  Heart,
  Star,
  ChevronDown,
  Menu,
  X,
  CheckCircle,
  XCircle,
  Flame,
  Calendar,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { InquiryForm } from "@/components/inquiry-form";
import {
  COPY,
  NAV_LINKS,
  MENU_IMAGES,
  COMPARISON_ROWS,
  FEATURES,
  REVIEWS,
  STATS,
  TEXT_CARDS,
  PARTNERS,
} from "@/lib/content";

const PHONE = "053-719-3790";
const PHONE_LINK = "tel:0537193790";

const HERO_BG =
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1920&q=80";

const FEATURE_ICONS = [Flame, Calendar, Package] as const;

function useCounter(target: number, active: boolean, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);

  return count;
}

function StatCard({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const count = useCounter(value, active);
  return (
    <div className="text-center">
      <p className="text-4xl font-bold text-[#FF6B2B] md:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-gray-600 md:text-base">{label}</p>
    </div>
  );
}

function ComparisonCell({ value }: { value: boolean | "vague" }) {
  if (value === "vague") {
    return (
      <span className="text-sm font-medium text-amber-600">{COPY.vague}</span>
    );
  }
  return value ? (
    <CheckCircle className="mx-auto size-6 text-green-500" />
  ) : (
    <XCircle className="mx-auto size-6 text-red-400" />
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-gray-900">
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#" className="text-xl font-bold text-[#FF6B2B]">
            {COPY.brand}
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 transition-colors hover:text-[#FF6B2B]"
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="bg-[#FF6B2B] text-white hover:bg-[#e55a1f]"
            >
              <a href={PHONE_LINK}>
                <Phone className="size-4" />
                {COPY.contactBtn}
              </a>
            </Button>
          </nav>
          <button
            type="button"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={COPY.menuAria}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-orange-100 bg-white px-4 py-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-2 text-gray-600 hover:text-[#FF6B2B]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className="mt-3 w-full bg-[#FF6B2B] text-white hover:bg-[#e55a1f]"
            >
              <a href={PHONE_LINK}>
                <Phone className="size-4" />
                {PHONE}
              </a>
            </Button>
          </nav>
        )}
      </header>

      <section className="relative flex min-h-screen items-center justify-center pt-16">
        <Image
          src={HERO_BG}
          alt={COPY.heroImageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
          <p className="mb-4 inline-block rounded-full bg-[#FF6B2B] px-4 py-1 text-sm font-medium">
            {COPY.heroBadge}
          </p>
          <h1 className="text-3xl leading-tight font-bold md:text-5xl lg:text-6xl">
            {COPY.heroTitle1}
            <br />
            <span className="text-[#FF6B2B]">{COPY.heroTitleHighlight}</span>{" "}
            {COPY.heroTitle2}
          </h1>
          <p className="mt-6 text-lg text-gray-200 md:text-xl">
            {COPY.heroSubtitle}
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-14 bg-[#FF6B2B] px-8 text-lg text-white hover:bg-[#e55a1f]"
          >
            <a href={PHONE_LINK}>
              <Phone className="size-5" />
              {COPY.heroCta} {PHONE}
            </a>
          </Button>
          <a
            href="#stats"
            className="mt-12 flex flex-col items-center text-white/70 transition-colors hover:text-white"
          >
            <span className="text-sm">{COPY.heroScroll}</span>
            <ChevronDown className="mt-1 size-5 animate-bounce" />
          </a>
        </div>
      </section>

      <section id="stats" ref={statsRef} className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-2 text-center text-2xl font-bold md:text-3xl">
            {COPY.statsTitle}
          </h2>
          <p className="mb-12 text-center text-gray-500">{COPY.statsPartners}</p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} active={statsVisible} />
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-orange-100 bg-[#FFF8F0] p-6">
            <Truck className="size-8 text-[#FF6B2B]" />
            <p className="text-center text-sm text-gray-700 md:text-base">
              {PARTNERS.map((name, i) => (
                <span key={name}>
                  {i > 0 && " · "}
                  <strong className="text-[#FF6B2B]">{name}</strong>
                </span>
              ))}
              {COPY.statsDelivery}
            </p>
          </div>
        </div>
      </section>

      <section id="story" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex size-24 items-center justify-center rounded-full bg-[#FF6B2B]/20">
                    <Heart className="size-12 text-[#FF6B2B]" />
                  </div>
                  <p className="text-sm text-gray-500">{COPY.storyPhoto}</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">{COPY.storyTitle}</h2>
              <div className="mt-6 space-y-4 leading-relaxed text-gray-700">
                <p>{COPY.storyP1}</p>
                <p>{COPY.storyP2}</p>
                <p>
                  {COPY.storyP3}
                  <br />
                  {COPY.storyP4}
                </p>
                <p className="text-lg font-semibold text-[#FF6B2B]">
                  {COPY.storyHighlight}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="compare" className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">
            {COPY.compareTitle}
          </h2>
          <p className="mb-12 text-center text-gray-500">
            {COPY.compareSubtitle}
          </p>
          <div className="overflow-hidden rounded-2xl border-2 border-[#FF6B2B] shadow-lg">
            <table className="w-full">
              <thead>
                <tr className="bg-[#FF6B2B] text-white">
                  <th className="px-4 py-4 text-left text-sm font-medium md:text-base">
                    {COPY.compareColItem}
                  </th>
                  <th className="px-4 py-4 text-center text-sm font-medium md:text-base">
                    {COPY.compareColCorp}
                  </th>
                  <th className="bg-[#e55a1f] px-4 py-4 text-center text-sm font-bold md:text-base">
                    {COPY.compareColUs}
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i % 2 === 0 ? "bg-[#FFF8F0]" : "bg-white"}
                  >
                    <td className="px-4 py-4 text-sm font-medium md:text-base">
                      {row.label}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <ComparisonCell value={row.corp} />
                    </td>
                    <td className="bg-orange-50/50 px-4 py-4 text-center">
                      <ComparisonCell value={row.us} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="features" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">
            {COPY.featuresTitle}
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {FEATURES.map((feature, i) => {
              const Icon = FEATURE_ICONS[i];
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-orange-100 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[#FF6B2B]/10">
                    <Icon className="size-8 text-[#FF6B2B]" />
                  </div>
                  <p className="text-xs font-medium tracking-wide text-[#FF6B2B] uppercase">
                    {feature.subtitle}
                  </p>
                  <h3 className="mt-2 text-xl font-bold">{feature.title}</h3>
                  <p className="mt-3 text-gray-600">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="lineup" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">
            {COPY.lineupTitle}
          </h2>
          <p className="mb-12 text-center text-gray-500">{COPY.lineupSubtitle}</p>

          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF8F0] shadow-md">
              <div className="relative h-56 md:h-64">
                <Image
                  src="https://images.unsplash.com/photo-1533777857889-11be63a1910a?w=800&q=80"
                  alt={COPY.lunchboxTitle}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#FF6B2B]">
                  {COPY.lunchboxTitle}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-700">
                  {COPY.lunchboxDesc}
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF8F0] shadow-md">
              <div className="relative h-56 md:h-64">
                <Image
                  src="https://images.unsplash.com/photo-1512621773951-a545e450b4d5?w=800&q=80"
                  alt={COPY.saladTitle}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#FF6B2B]">
                  {COPY.saladTitle}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-700">
                  {COPY.saladDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {TEXT_CARDS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-orange-100 bg-[#FFF8F0] p-6 transition-shadow hover:shadow-md"
              >
                <Utensils className="mb-3 size-6 text-[#FF6B2B]" />
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-16 mb-8 text-center text-2xl font-bold">
            {COPY.menuExamples}
          </h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {MENU_IMAGES.map((menu) => (
              <div
                key={menu.name}
                className="group overflow-hidden rounded-xl shadow-sm"
              >
                <div className="relative aspect-square">
                  <Image
                    src={menu.url}
                    alt={menu.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 16vw"
                  />
                </div>
                <p className="bg-white py-2 text-center text-sm font-medium">
                  {menu.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">
            {COPY.reviewsTitle}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.author}
                className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-[#FF6B2B] text-[#FF6B2B]"
                    />
                  ))}
                </div>
                <p className="leading-relaxed text-gray-700">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-4 text-sm font-medium text-[#FF6B2B]">
                  — {review.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-[#FFF8F0] py-20">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="mb-2 text-center text-3xl font-bold">
            {COPY.inquiryTitle}
          </h2>
          <p className="mb-8 text-center text-gray-500">{COPY.inquirySubtitle}</p>
          <InquiryForm />
        </div>
      </section>

      <section id="contact" className="bg-[#FF6B2B] py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-4xl">{COPY.ctaTitle}</h2>
          <a
            href={PHONE_LINK}
            className="mt-8 block text-4xl font-bold tracking-wide transition-opacity hover:opacity-90 md:text-6xl"
          >
            {PHONE}
          </a>
          <div className="mt-6 flex items-center justify-center gap-2 text-white/90">
            <Clock className="size-5" />
            <span>
              {COPY.businessHours}: {COPY.businessHoursValue}
            </span>
          </div>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="mt-8 h-14 bg-white px-8 text-lg text-[#FF6B2B] hover:bg-orange-50"
          >
            <a href={PHONE_LINK}>
              <Phone className="size-5" />
              {COPY.callNow}
            </a>
          </Button>
        </div>
      </section>

      <footer className="border-t border-orange-100 bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-xl font-bold text-[#FF6B2B]">{COPY.brand}</p>
              <p className="mt-2 text-sm text-gray-500">
                {COPY.footerTagline1}
                <br />
                {COPY.footerTagline2}
              </p>
            </div>
            <div>
              <p className="font-semibold">{COPY.footerContact}</p>
              <a
                href={PHONE_LINK}
                className="mt-2 flex items-center gap-2 text-[#FF6B2B] hover:underline"
              >
                <Phone className="size-4" />
                {PHONE}
              </a>
              <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                <Clock className="size-4" />
                {COPY.footerWeekday} 09:00 - 18:00
              </p>
            </div>
            <div>
              <p className="font-semibold">{COPY.footerAddress}</p>
              <p className="mt-2 text-sm text-gray-600">
                {COPY.footerAddressValue}
              </p>
            </div>
          </div>
          <p className="mt-8 border-t border-orange-100 pt-8 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} {COPY.brand}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
