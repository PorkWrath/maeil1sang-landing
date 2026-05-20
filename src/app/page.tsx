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

const PHONE = "053-719-3790";
const PHONE_LINK = "tel:0537193790";

const HERO_BG =
  "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?w=1920&q=80";

const MENU_IMAGES = [
  {
    name: "\ube44\ube54\ubc25",
    url: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&q=80",
  },
  {
    name: "\ubd88\uace0\uae30",
    url: "https://images.unsplash.com/photo-1590301157893-4a02d1e22ae2?w=600&q=80",
  },
  {
    name: "\uae40\uce58\uc9f0\uac1c",
    url: "https://images.unsplash.com/photo-1563379903777-16fc1216bcb0?w=600&q=80",
  },
  {
    name: "\ud55c\uc815\uc2dd",
    url: "https://images.unsplash.com/photo-1588168333286-c03aecfdbfcb?w=600&q=80",
  },
  {
    name: "\ubc18\ucc2c",
    url: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=600&q=80",
  },
  {
    name: "\uad6d\ubb34",
    url: "https://images.unsplash.com/photo-1504328345606-1c5c771cde54?w=600&q=80",
  },
];

const COMPARISON_ROWS = [
  { label: "\uacf5\uc7a5\uc2dd \ub300\ub7c9\uc0dd\uc0b0", corp: true, us: false },
  { label: "\uc0ac\uc7a5\uc774 \uc9c1\uc811 \uc870\ub9ac", corp: false, us: true },
  { label: "\ub9e4\uc77c \ubc14\ub00c\ub294 \uba54\ub274", corp: false, us: true },
  { label: "\uc624\ube10 \uc694\ub9ac", corp: false, us: true },
  { label: "\ub300\uae30\uc5c5 \uc2dd\uc790\uc7ac", corp: true, us: true },
  { label: "\uc815\uc2dc \ubc30\ub2ec 100%", corp: "vague" as const, us: true },
  { label: "\uc804\ud654\ud558\uba74 \uc0ac\uc7a5 \uc9c1\uc811 \ubc1b\uc74c", corp: false, us: true },
];

const FEATURES = [
  {
    icon: Flame,
    title: "\uc624\ube10 \uc694\ub9ac",
    subtitle: "\uacbd\uc7c1\uc0ac \uc5c6\uc74c",
    desc: "\ud2b9\uae30\uc9c0 \uc54a\uace0 \uad6c\uc6cc\uc11c \ub354 \uac74\uac15\ud558\uac8c",
  },
  {
    icon: Calendar,
    title: "\ub9e4\uc77c \ubc14\ub00c\ub294 \uba54\ub274",
    subtitle: "1\ub144 365\uc77c",
    desc: "\uac19\uc740 \uba54\ub274 \uc5c6\uc74c",
  },
  {
    icon: Package,
    title: "\ub300\uae30\uc5c5 \uc2dd\uc790\uc7ac",
    subtitle: "\uc9c1\uac70\ub798",
    desc: "\uc0bc\uc131\uc6e8\uc2a4\ud1a0\ub9ac \u00b7 \ud604\ub300\uadf8\ub9b0\ud478\ub4dc \u00b7 \ub3d9\uc6d0\ud648\ud478\ub4dc",
  },
];

const REVIEWS = [
  {
    text: "\uc804\ud654\ud558\uba74 \uc0ac\uc7a5\ub2d8\uc774 \uc9c1\uc811 \ubc1b\uc544\uc694. \uc774\uac8c \ub2e4\ud568\ud478\ub4dc\ub791 \ub2e4\ub978 \uc810",
    author: "IT\ud68c\uc0ac \ub9c8\ucf00\ud130",
  },
  {
    text: "\ubc30\ub2ec \ud55c \ubc88\ub3c4 \uc548 \ub290\ub978 \uc9d1\uc740 \uc5ec\uae30\ubfd0",
    author: "\uc2a4\ud0c0\ud2b8\uc5c5 \ub300\ud45c",
  },
  {
    text: "\ub9e4\uc77c \uba54\ub274\uac00 \ub2ec\ub77c\uc11c \uc9c8\ub9b4 \ud2c0\uc774 \uc5c6\uc5b4\uc694",
    author: "\ubc95\uc778 \ub2f4\ub2f9\uc790",
  },
];

const STATS = [
  { value: 100, suffix: "%", label: "\ubc30\ub2ec \uc815\uc2dc \ub3c4\ucc29\ub960" },
  { value: 200, suffix: "\uacf3+", label: "\uac70\ub798 \uc5c5\uccb4" },
  { value: 300, suffix: "\uac00\uc9c0+", label: "\uc5f0\uac04 \uba54\ub274" },
];

const TEXT_CARDS = [
  {
    title: "\uac04\uc2dd",
    desc: "\uc624\ud6c4 \ud5c8\uae30\ub97c \ub2ec\ub798\ub294 \uac74\uac15\ud55c \uac04\uc2dd. \ub2e8\uccb4 \uc8fc\ubb38 \uac00\ub2a5\ud569\ub2c8\ub2e4.",
  },
  {
    title: "\ud589\uc0ac\ub3c4\uc2dc\ub77d",
    desc: "\ud68c\uc0ac \ud589\uc0ac, \uc6cc\ud06c\uc0f7, \uc138\ubbf8\ub098 \ub4f1 \ud2b9\ubcc4\ud55c \ub0a0\uc744 \uc704\ud55c \ud504\ub9ac\ubbf8\uc5c4 \ub3c4\uc2dc\ub77d.",
  },
  {
    title: "\uc704\ud0c1\uae09\uc2dd",
    desc: "\uc0ac\ub0b4 \uc2dd\ub2f9 \uc6b4\uc601\uc774 \ubd80\ub2f4\uc2a4\ub7ec\uc6b0\uc2e0\uac00\uc694? \ub9e4\uc77c\ud55c\uc0c1\uc774 \uc9c1\uc811 \uc6b4\uc601\ud574 \ub4dc\ub9bd\ub2c8\ub2e4.",
  },
];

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
    return <span className="text-sm font-medium text-amber-600">{"????"}</span>;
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

  const navLinks = [
    { href: "#story", label: "\uc2a4\ud1a0\ub9ac" },
    { href: "#compare", label: "\ube44\uad50" },
    { href: "#features", label: "\uac15\uc810" },
    { href: "#lineup", label: "\uba54\ub274" },
    { href: "#reviews", label: "\ud6c4\uae30" },
    { href: "#inquiry", label: "\uc0c1\ub2f4" },
    { href: "#contact", label: "\ubb38\uc758" },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-gray-900">
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <a href="#" className="text-xl font-bold text-[#FF6B2B]">
            {"????????"}
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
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
                {"???????"}
              </a>
            </Button>
          </nav>
          <button
            type="button"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={"?????"}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-orange-100 bg-white px-4 py-4 md:hidden">
            {navLinks.map((link) => (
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
          alt="\ud55c\uad6d \uc74c\uc2dd"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
          <p className="mb-4 inline-block rounded-full bg-[#FF6B2B] px-4 py-1 text-sm font-medium">
            {"???? ???????? ??????"}
          </p>
          <h1 className="text-3xl leading-tight font-bold md:text-5xl lg:text-6xl">
            {"?????????? ?????? ?????? ??"},
            <br />
            <span className="text-[#FF6B2B]">{"??????? ??? ?????"}</span>{" "}
            \ub3c4\uc2dc\ub77d
          </h1>
          <p className="mt-6 text-lg text-gray-200 md:text-xl">
            {"???? ?????"} 200\uacf3\uc774 \uc120\ud0dd\ud55c \uc774\uc720\uac00 \uc788\uc2b5\ub2c8\ub2e4
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-14 bg-[#FF6B2B] px-8 text-lg text-white hover:bg-[#e55a1f]"
          >
            <a href={PHONE_LINK}>
              <Phone className="size-5" />
              {"????? ???"} {PHONE}
            </a>
          </Button>
          <a
            href="#stats"
            className="mt-12 flex flex-col items-center text-white/70 transition-colors hover:text-white"
          >
            <span className="text-sm">{"?? ????????"}</span>
            <ChevronDown className="mt-1 size-5 animate-bounce" />
          </a>
        </div>
      </section>

      <section id="stats" ref={statsRef} className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-2 text-center text-2xl font-bold md:text-3xl">
            {"???????? ???? ????"}
          </h2>
          <p className="mb-12 text-center text-gray-500">
            {"????????? ?????????"}: \uc0bc\uc131\uc6e8\uc2a4\ud1a0\ub9ac \u00b7
            \ud604\ub300\uadf8\ub9b0\ud478\ub4dc \u00b7 \ub3d9\uc6d0\ud648\ud478\ub4dc
          </p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} active={statsVisible} />
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-orange-100 bg-[#FFF8F0] p-6">
            <Truck className="size-8 text-[#FF6B2B]" />
            <p className="text-center text-sm text-gray-700 md:text-base">
              <strong className="text-[#FF6B2B]">{"????????????????"}</strong>{" "}
              \u00b7 <strong className="text-[#FF6B2B]">{"??????????????"}</strong>{" "}
              \u00b7 <strong className="text-[#FF6B2B]">{"??????????????"}</strong>
              {"?????? ?? ???? ????????? ????????? ???????????"}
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
                  <p className="text-sm text-gray-500">{"????????? ?????"}</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold md:text-4xl">
                {"????? ?? ??????? ?????????????"}
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-gray-700">
                <p>{"??????? ????????????? ??????? ??????? ???????????????"}.</p>
                <p>{"??? ?? ????? ???????? ?????? ?????? ??????????????????"}.</p>
                <p>
                  {"????????????????"}, \ud604\ub300\uadf8\ub9b0\ud478\ub4dc, \ub3d9\uc6d0\ud648\ud478\ub4dc\uc5d0\uc11c
                  <br />
                  {"?? ???? ????????? ????????? ????? ??? ???????????"}.
                </p>
                <p className="text-lg font-semibold text-[#FF6B2B]">
                  {"??????? ??? ??????"}, \uc0ac\uc7a5\uc774 \uc9c1\uc811 \ucc45\uc784\uc9d1\ub2c8\ub2e4.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="compare" className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">
            {"??????? ?????"} vs \ub9e4\uc77c\ud55c\uc0c1
          </h2>
          <p className="mb-12 text-center text-gray-500">
            {"??? ???? ?????"} 200\uacf3\uc774 \ub9e4\uc77c\ud55c\uc0c1\uc744 \uc120\ud0dd\ud588\uc744\uae4c\uc694?
          </p>
          <div className="overflow-hidden rounded-2xl border-2 border-[#FF6B2B] shadow-lg">
            <table className="w-full">
              <thead>
                <tr className="bg-[#FF6B2B] text-white">
                  <th className="px-4 py-4 text-left text-sm font-medium md:text-base">
                    {"????"}
                  </th>
                  <th className="px-4 py-4 text-center text-sm font-medium md:text-base">
                    {"??????? ?????"}
                  </th>
                  <th className="bg-[#e55a1f] px-4 py-4 text-center text-sm font-bold md:text-base">
                    {"????????"}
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
            {"???????????? ???"}
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-orange-100 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[#FF6B2B]/10">
                  <feature.icon className="size-8 text-[#FF6B2B]" />
                </div>
                <p className="text-xs font-medium tracking-wide text-[#FF6B2B] uppercase">
                  {feature.subtitle}
                </p>
                <h3 className="mt-2 text-xl font-bold">{feature.title}</h3>
                <p className="mt-3 text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="lineup" className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">
            {"?????????? ????? ?????"}
          </h2>
          <p className="mb-12 text-center text-gray-500">
            {"????? ????????? ??????????????????????"}, \ud55c \uacf3\uc5d0\uc11c \ud574\uacb0\ud558\uc138\uc694
          </p>

          <div className="mb-8 grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF8F0] shadow-md">
              <div className="relative h-56 md:h-64">
                <Image
                  src="https://images.unsplash.com/photo-1533777857889-11be63a1910a?w=800&q=80"
                  alt={"????????????"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#FF6B2B]">{"????????????"}</h3>
                <p className="mt-3 leading-relaxed text-gray-700">
                  {"?? ???????? ?????"}, \uc601\uc591\uc0ac\uac00 \uc124\uacc4\ud55c \uade0\ud615 \uc7a1\ud78c \ud55c \ub07c.
                  \uc624\ube10 \uc694\ub9ac\ub85c \ub354 \uac74\uac15\ud558\uac8c.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-orange-100 bg-[#FFF8F0] shadow-md">
              <div className="relative h-56 md:h-64">
                <Image
                  src="https://images.unsplash.com/photo-1512621773951-a545e450b4d5?w=800&q=80"
                  alt={"????????"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#FF6B2B]">{"????????"}</h3>
                <p className="mt-3 leading-relaxed text-gray-700">
                  {"????????? ??????? ????? ???????? ?????????"}. \uac74\uac15\ud55c
                  \ub2e4\uc774\uc5b4\ud2b8 \uc2dd\ub2e8\uc744 \ucc45\uc784\uc9d1\ub2c8\ub2e4.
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
            {"???????? ????? ??????"}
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
          <h2 className="mb-12 text-center text-3xl font-bold">{"?? ????"}</h2>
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
                  {"???"} {review.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="bg-[#FFF8F0] py-20">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="mb-2 text-center text-3xl font-bold">
            {"\ubb34\ub8cc \uc0c1\ub2f4 \uc2e0\uccad"}
          </h2>
          <p className="mb-8 text-center text-gray-500">
            {"\uc810\uc2ec \ub3c4\uc2dc\ub77d, \uba54\ub274, \uc778\uc6d0 \ub4f1 \uad81\uae08\ud55c \uc810\uc744 \ub0a8\uaca8\uc8fc\uc2dc\uba74 \ube60\ub974\uac8c \ub2f5\ubcc0\ub4dc\ub9bd\ub2c8\ub2e4."}
          </p>
          <InquiryForm />
        </div>
      </section>

      <section id="contact" className="bg-[#FF6B2B] py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold md:text-4xl">
            {"????? ??? ????? ???? ????????? ?????????????"}
          </h2>
          <a
            href={PHONE_LINK}
            className="mt-8 block text-4xl font-bold tracking-wide transition-opacity hover:opacity-90 md:text-6xl"
          >
            {PHONE}
          </a>
          <div className="mt-6 flex items-center justify-center gap-2 text-white/90">
            <Clock className="size-5" />
            <span>{"???????????"}: \ud3c9\uc77c 09:00 - 18:00</span>
          </div>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="mt-8 h-14 bg-white px-8 text-lg text-[#FF6B2B] hover:bg-orange-50"
          >
            <a href={PHONE_LINK}>
              <Phone className="size-5" />
              {"???? ?????????"}
            </a>
          </Button>
        </div>
      </section>

      <footer className="border-t border-orange-100 bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="text-xl font-bold text-[#FF6B2B]">{"????????"}</p>
              <p className="mt-2 text-sm text-gray-500">
                {"??????? ??? ?????? ??? ??????????"}
                <br />
                {"???? ???????? ??????"}
              </p>
            </div>
            <div>
              <p className="font-semibold">{"??????"}</p>
              <a
                href={PHONE_LINK}
                className="mt-2 flex items-center gap-2 text-[#FF6B2B] hover:underline"
              >
                <Phone className="size-4" />
                {PHONE}
              </a>
              <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                <Clock className="size-4" />
                {"???"} 09:00 - 18:00
              </p>
            </div>
            <div>
              <p className="font-semibold">{"????"}</p>
              <p className="mt-2 text-sm text-gray-600">
                {"????????????"} (\uc0c1\uc138 \uc8fc\uc18c \ubb38\uc758 \uc2dc \uc548\ub0b4)
              </p>
            </div>
          </div>
          <p className="mt-8 border-t border-orange-100 pt-8 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} \ub9e4\uc77c\ud55c\uc0c1. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
