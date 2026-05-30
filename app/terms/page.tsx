import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Syarat dan ketentuan penggunaan layanan Cuap.",
};

export default function TermsPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <header
        className="h-16 flex items-center px-6 border-b"
        style={{ borderColor: "var(--color-border)" }}
      >
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight"
          style={{ color: "var(--color-accent)" }}
        >
          cuap
        </Link>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full py-16 px-6">
        <h1
          className="text-3xl font-extrabold mb-4"
          style={{ color: "var(--color-text)" }}
        >
          Syarat &amp; Ketentuan
        </h1>
        <p className="text-sm mb-8" style={{ color: "var(--color-text-muted)" }}>
          Terakhir diperbarui: 30 Mei 2026
        </p>
        <div
          className="prose max-w-none text-base leading-relaxed space-y-4"
          style={{ color: "var(--color-text)" }}
        >
          {/* TODO: Replace with final legal text from legal team */}
          <p>
            Dokumen syarat dan ketentuan lengkap sedang dalam proses finalisasi.
            Silakan hubungi{" "}
            <a
              href="mailto:halo@cuap.id"
              className="underline"
              style={{ color: "var(--color-accent)" }}
            >
              halo@cuap.id
            </a>{" "}
            untuk pertanyaan.
          </p>
        </div>
      </main>

      <footer
        className="py-8 text-center text-sm"
        style={{ color: "var(--color-text-muted)" }}
      >
        <Link href="/" className="underline hover:opacity-80">
          Kembali ke Beranda
        </Link>
      </footer>
    </div>
  );
}
