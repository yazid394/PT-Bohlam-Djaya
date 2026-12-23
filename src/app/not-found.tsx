import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-midnight px-6 text-text-light">
      <div className="max-w-xl text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-glow/90">404</p>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.02em] sm:text-5xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-5 text-base leading-8 text-text-light-muted">
          Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-teal px-6 py-3 text-sm font-semibold text-midnight transition hover:bg-teal-hover"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
