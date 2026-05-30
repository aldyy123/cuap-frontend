"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Mic, Users, Coins } from "lucide-react";
import Button from "./components/Button";
import Input from "./components/Input";
import Card from "./components/Card";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "var(--color-bg)" }}>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored ?? (prefersDark ? "dark" : "light"));
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  }

  return (
    <button
      onClick={toggle}
      aria-label={theme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
      className="inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors hover:opacity-80"
      style={{ backgroundColor: "var(--color-surface-alt)", color: "var(--color-text)" }}
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}

function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: "var(--color-bg)", borderBottom: "1px solid var(--color-border)" }}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <span
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: "var(--color-accent)" }}
        >
          cuap
        </span>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#"
            className="text-sm font-medium transition-opacity hover:opacity-70"
            style={{ color: "var(--color-text)" }}
          >
            Masuk
          </a>
          <Button variant="primary" size="sm" href="#waitlist">
            Daftar →
          </Button>
        </div>
      </nav>
    </header>
  );
}

function HeroSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { message?: string }).message ?? "Coba lagi ya.");
      }
      setState("success");
      setEmail("");
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Ada yang nggak beres. Tim kita lagi cek.");
    }
  }

  return (
    <section
      id="hero"
      className="py-20 px-4 sm:px-6"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column */}
        <div>
          <h1
            className="font-extrabold tracking-tight leading-tight mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)", color: "var(--color-text)" }}
          >
            Ruang ngobrol untuk{" "}
            <span style={{ color: "var(--color-accent-on-light, var(--color-accent))" }}>generasi Indonesia</span>
          </h1>

          <p
            className="text-base sm:text-lg leading-relaxed mb-8"
            style={{ color: "var(--color-text-muted)" }}
          >
            Platform audio sosial untuk ngobrol, connect, dan tumbuh bersama komunitas.
          </p>

          {state === "success" ? (
            <div
              className="rounded-[var(--radius-xl)] p-6"
              style={{ backgroundColor: "var(--color-surface-alt)" }}
            >
              <p className="text-xl font-extrabold mb-1" style={{ color: "var(--color-text)" }}>
                Yeay, terdaftar! 🎉
              </p>
              <p style={{ color: "var(--color-text-muted)" }}>
                Kami kabarin kamu begitu Cuap siap. Pantau terus ya!
              </p>
            </div>
          ) : (
            <form
              id="waitlist"
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
              aria-label="Formulir pendaftaran waitlist"
            >
              <label htmlFor="waitlist-email" className="sr-only">
                Alamat email
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                placeholder="Masukkan email kamu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={state === "loading"}
                className="flex-1 h-11 px-4 rounded-xl text-sm outline-none transition-all focus:ring-2 disabled:opacity-60"
                style={{
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-text)",
                  border: "1.5px solid var(--color-border)",
                }}
              />
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={state === "loading" || !email.trim()}
              >
                {state === "loading" ? "Bentar ya…" : "Daftar Gratis →"}
              </Button>
            </form>
          )}

          {state === "error" && (
            <p className="mt-3 text-sm" style={{ color: "var(--color-error)" }} role="alert">
              {errorMsg}
            </p>
          )}

          <p className="mt-4 text-sm" style={{ color: "var(--color-text-muted)" }}>
            Sudah <strong style={{ color: "var(--color-text)" }}>10.000+</strong> pengguna bergabung
          </p>
        </div>

        {/* Right column — phone mockup placeholder */}
        <div className="flex justify-center lg:justify-end">
          <div
            className="relative w-56 h-[440px] rounded-[2.5rem] flex items-center justify-center shadow-2xl"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "8px solid var(--color-border)",
            }}
            aria-label="Pratinjau tampilan aplikasi Cuap"
            role="img"
          >
            {/* notch */}
            <div
              className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full"
              style={{ backgroundColor: "var(--color-border)" }}
              aria-hidden="true"
            />
            {/* mock screen content */}
            <div className="flex flex-col items-center gap-3 px-4 text-center">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--color-accent)", color: "var(--color-text)" }}
                aria-hidden="true"
              >
                <Mic size={28} />
              </div>
              <p className="text-xs font-semibold" style={{ color: "var(--color-text)" }}>
                Audio Room Aktif
              </p>
              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-2 rounded-full animate-pulse"
                    style={{
                      height: `${8 + i * 6}px`,
                      backgroundColor: "var(--color-accent)",
                      animationDelay: `${i * 0.15}s`,
                    }}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: <span style={{ color: "var(--color-accent)" }}><Mic size={32} aria-hidden="true" /></span>,
      title: "Live Audio Rooms",
      desc: "Ngobrol langsung dengan siapa saja",
    },
    {
      icon: <span style={{ color: "var(--color-accent)" }}><Users size={32} aria-hidden="true" /></span>,
      title: "Bangun Komunitas",
      desc: "Temukan orang-orang dengan minat yang sama",
    },
    {
      icon: <span style={{ color: "var(--color-accent)" }}><Coins size={32} aria-hidden="true" /></span>,
      title: "Dapatkan Token",
      desc: "Dukung kreator favorit kamu",
    },
  ];

  return (
    <section
      id="fitur"
      className="py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--color-surface-alt)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
            style={{ color: "var(--color-text)" }}
          >
            Kenapa Cuap beda?
          </h2>
          <p className="max-w-lg mx-auto text-base sm:text-lg" style={{ color: "var(--color-text-muted)" }}>
            Lebih dari sekadar chat — audio sosial yang bikin komunitas tumbuh bareng.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title}>
              <div className="mb-4">{f.icon}</div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: "var(--color-text)" }}
              >
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-muted)" }}>
                {f.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="py-10 px-4 sm:px-6"
      style={{ backgroundColor: "var(--color-text)", color: "var(--color-bg)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <span className="text-xl font-extrabold" style={{ color: "var(--color-accent)" }}>
          cuap
        </span>

        <nav className="flex flex-wrap justify-center gap-6 text-sm" aria-label="Footer navigation">
          <a href="#" className="transition-opacity hover:opacity-70" style={{ color: "var(--color-border)" }}>
            Tentang
          </a>
          <a href="#" className="transition-opacity hover:opacity-70" style={{ color: "var(--color-border)" }}>
            Blog
          </a>
          <a href="mailto:halo@cuap.id" className="transition-opacity hover:opacity-70" style={{ color: "var(--color-border)" }}>
            Kontak
          </a>
          <a href="/privacy" className="transition-opacity hover:opacity-70" style={{ color: "var(--color-border)" }}>
            Kebijakan Privasi
          </a>
          <a href="/terms" className="transition-opacity hover:opacity-70" style={{ color: "var(--color-border)" }}>
            Syarat &amp; Ketentuan
          </a>
        </nav>

        <p className="text-xs" style={{ color: "var(--color-bg)", opacity: 0.6 }}>
          © 2026 Cuap. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
