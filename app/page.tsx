"use client";

import { useState } from "react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: "var(--cream)" }}>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AppStoreSection />
        <WaitlistSection />
      </main>
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: "var(--cream)", borderBottom: "1px solid var(--gray-100)" }}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="text-2xl font-extrabold tracking-tight"
            style={{ color: "var(--coral)" }}
          >
            cuap
          </span>
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ backgroundColor: "var(--sunset-peach)", color: "var(--ink)" }}
          >
            beta
          </span>
        </div>
        <a
          href="#waitlist"
          className="hidden sm:inline-flex items-center justify-center h-9 px-5 rounded-full text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ backgroundColor: "var(--coral)", color: "#fff" }}
        >
          Daftar sekarang
        </a>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-20 pb-28 px-4 sm:px-6">
      {/* background blobs */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: "var(--coral)" }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-16 -left-24 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ backgroundColor: "var(--twilight)" }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-sm font-medium"
          style={{ backgroundColor: "var(--gray-100)", color: "var(--twilight)" }}
        >
          <span>🎙️</span>
          <span>Suara kamu, identitasmu</span>
        </div>

        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6"
          style={{ color: "var(--ink)" }}
        >
          Kenalan yang beda,
          <br />
          <span style={{ color: "var(--coral)" }}>lewat suara.</span>
        </h1>

        <p
          className="max-w-xl mx-auto text-lg sm:text-xl leading-relaxed mb-10"
          style={{ color: "var(--gray-700)" }}
        >
          Cuap bukan soal foto sempurna. Di sini kamu kenalan lewat audio clip asli — suaramu
          yang bikin kesan pertama.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#waitlist"
            className="w-full sm:w-auto flex items-center justify-center h-14 px-8 rounded-full text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-lg"
            style={{ backgroundColor: "var(--coral)", color: "#fff" }}
          >
            Yuk, ikut waitlist dulu!
          </a>
          <a
            href="#cara-kerja"
            className="w-full sm:w-auto flex items-center justify-center h-14 px-8 rounded-full text-base font-semibold border-2 transition-all hover:bg-white/50"
            style={{ borderColor: "var(--gray-300)", color: "var(--ink)" }}
          >
            Gimana cara kerjanya?
          </a>
        </div>

        {/* social proof counter */}
        <p className="mt-8 text-sm" style={{ color: "var(--gray-500)" }}>
          Sudah <strong style={{ color: "var(--coral)" }}>2.000+</strong> orang ikut waitlist 🎉
        </p>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      emoji: "🎙️",
      title: "Audio Bio",
      desc: "Rekam voice note 30 detik untuk perkenalan diri. Suaramu lebih jujur dari foto mana pun.",
    },
    {
      emoji: "🎧",
      title: "Dengarkan Dulu",
      desc: "Swipe berdasarkan suara, bukan muka. Koneksi yang terbentuk lebih natural dan tulus.",
    },
    {
      emoji: "🎁",
      title: "Kirim Hadiah Suara",
      desc: "Kirim voice gift ke orang yang kamu suka. Momen kecil yang bikin hati hangat.",
    },
    {
      emoji: "⚡",
      title: "Live Audio Room",
      desc: "Ngobrol langsung di audio room bareng orang-orang seru. Kayak nongkrong, tapi di mana aja.",
    },
    {
      emoji: "🛡️",
      title: "Aman dan Nyaman",
      desc: "Verifikasi nomor HP, moderasi konten, dan kontrol privasi penuh ada di tanganmu.",
    },
    {
      emoji: "✨",
      title: "Match yang Relevan",
      desc: "Algoritma kami belajar dari preferensimu biar rekomendasinya makin pas setiap hari.",
    },
  ];

  return (
    <section id="fitur" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
            style={{ color: "var(--ink)" }}
          >
            Kenapa Cuap beda?
          </h2>
          <p className="max-w-lg mx-auto text-base sm:text-lg" style={{ color: "var(--gray-700)" }}>
            Bukan cuma swipe kiri-kanan. Cuap bikin kenalan jadi lebih hangat dan lebih nyata.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl p-6 transition-shadow hover:shadow-md"
              style={{ backgroundColor: "#fff", border: "1px solid var(--gray-100)" }}
            >
              <div className="text-3xl mb-4">{f.emoji}</div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: "var(--ink)" }}
              >
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--gray-700)" }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Rekam bio suaramu",
      desc: "Cerita 30 detik tentang dirimu. Santai aja, nggak perlu sempurna.",
    },
    {
      num: "02",
      title: "Dengarkan & swipe",
      desc: "Dengerin bio orang lain. Kalau cocok, swipe kanan. Sesimpel itu.",
    },
    {
      num: "03",
      title: "Mulai ngobrol",
      desc: "Kalau saling suka, kirim pesan atau lompat langsung ke audio chat.",
    },
  ];

  return (
    <section
      id="cara-kerja"
      className="py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--deep-plum)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
            Cara kerjanya gampang banget
          </h2>
          <p className="max-w-md mx-auto text-base sm:text-lg" style={{ color: "var(--sunset-peach)" }}>
            Tiga langkah, dan kamu udah bisa ketemu orang baru yang seru.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 sm:gap-4">
          {steps.map((step, i) => (
            <div key={step.num} className="flex-1 text-center sm:text-left relative">
              {i < steps.length - 1 && (
                <div
                  className="hidden sm:block absolute top-6 left-1/2 w-full h-0.5 opacity-30"
                  style={{ backgroundColor: "var(--sunset-peach)" }}
                  aria-hidden="true"
                />
              )}
              <div
                className="inline-flex items-center justify-center w-12 h-12 rounded-full text-lg font-extrabold mb-4 relative z-10"
                style={{ backgroundColor: "var(--coral)", color: "#fff" }}
              >
                {step.num}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--gray-300)" }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppStoreSection() {
  return (
    <section className="py-24 px-4 sm:px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-3"
          style={{ color: "var(--coral)" }}
        >
          Segera hadir
        </p>
        <h2
          className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
          style={{ color: "var(--ink)" }}
        >
          Cuap di HP kamu
        </h2>
        <p className="text-base sm:text-lg mb-10" style={{ color: "var(--gray-700)" }}>
          Cuap akan tersedia di App Store dan Google Play. Daftar waitlist sekarang biar kamu
          jadi yang pertama dapat akses!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* App Store placeholder */}
          <button
            disabled
            className="flex items-center gap-3 px-6 py-3 rounded-xl opacity-50 cursor-not-allowed"
            style={{ backgroundColor: "var(--ink)", color: "#fff" }}
            aria-label="App Store — coming soon"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.06.04c-.22.14-2.19 1.28-2.17 3.83.03 3.02 2.65 4.03 2.68 4.04l-.09.27zM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span>
              <span className="block text-xs leading-none opacity-70">Coming soon on</span>
              <span className="block text-base font-bold leading-tight">App Store</span>
            </span>
          </button>

          {/* Google Play placeholder */}
          <button
            disabled
            className="flex items-center gap-3 px-6 py-3 rounded-xl opacity-50 cursor-not-allowed"
            style={{ backgroundColor: "var(--ink)", color: "#fff" }}
            aria-label="Google Play — coming soon"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6" aria-hidden="true">
              <path d="M3.18 23.76c.36.2.81.2 1.21-.04l10.98-6.37-2.77-2.8-9.42 9.21zm-1.34-20.1C1.62 3.96 1.5 4.3 1.5 4.71v14.58c0 .41.12.75.34 1.01l.06.06 8.16-8.16v-.2L1.84 3.6l-.0.06zm17.2 7.04l-2.2-1.28-3.12 3.12 3.12 3.12 2.2-1.28c.63-.36.63-1.32 0-1.68zM4.39.28C4 .04 3.55.04 3.19.28L12.57 9.7l-2.77-2.77L4.39.28z" />
            </svg>
            <span>
              <span className="block text-xs leading-none opacity-70">Coming soon on</span>
              <span className="block text-base font-bold leading-tight">Google Play</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function WaitlistSection() {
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
        throw new Error(data.message ?? "Coba lagi ya.");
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
      id="waitlist"
      className="py-24 px-4 sm:px-6"
      style={{ backgroundColor: "var(--coral)" }}
    >
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 text-white">
          Mau duluan? Daftar waitlist!
        </h2>
        <p className="text-base sm:text-lg mb-10" style={{ color: "rgba(255,255,255,0.85)" }}>
          Masukin email kamu dan kami kasih akses pertama pas Cuap launch.
        </p>

        {state === "success" ? (
          <div
            className="rounded-2xl p-6 text-center"
            style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
          >
            <p className="text-2xl font-extrabold text-white mb-2">Yeay, terdaftar! 🎉</p>
            <p style={{ color: "rgba(255,255,255,0.85)" }}>
              Kami kabarin kamu begitu Cuap siap. Pantau terus ya!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="waitlist-email" className="sr-only">
              Alamat email
            </label>
            <input
              id="waitlist-email"
              type="email"
              required
              placeholder="email@kamu.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={state === "loading"}
              className="flex-1 h-14 px-5 rounded-full text-base outline-none placeholder-gray-400 disabled:opacity-60"
              style={{
                backgroundColor: "#fff",
                color: "var(--ink)",
                border: "2px solid transparent",
              }}
            />
            <button
              type="submit"
              disabled={state === "loading" || !email.trim()}
              className="h-14 px-7 rounded-full text-base font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              style={{ backgroundColor: "var(--ink)", color: "#fff" }}
            >
              {state === "loading" ? "Bentar ya…" : "Lanjutkan"}
            </button>
          </form>
        )}

        {state === "error" && (
          <p className="mt-4 text-sm" style={{ color: "rgba(255,255,255,0.9)" }}>
            Ups, nggak nyambung nih. {errorMsg}
          </p>
        )}

        <p className="mt-5 text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
          Nggak ada spam. Unsubscribe kapan aja.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="py-10 px-4 sm:px-6"
      style={{ backgroundColor: "var(--ink)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <span className="text-xl font-extrabold" style={{ color: "var(--coral)" }}>
          cuap
        </span>

        <nav className="flex flex-wrap justify-center gap-6 text-sm" aria-label="Footer navigation">
          <a
            href="/privacy"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--gray-300)" }}
          >
            Kebijakan Privasi
          </a>
          <a
            href="/terms"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--gray-300)" }}
          >
            Syarat &amp; Ketentuan
          </a>
          <a
            href="mailto:halo@cuap.id"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--gray-300)" }}
          >
            Kontak
          </a>
        </nav>

        <p className="text-xs" style={{ color: "var(--gray-500)" }}>
          © {new Date().getFullYear()} Cuap. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
