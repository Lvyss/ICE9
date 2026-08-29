import { Github, Linkedin, ArrowRight } from "lucide-react";

const PORTFOLIOS = [
  {
    initials: "-",
    name: "-",
    role: "Frontend Developer",
    href: "#",
  },
  {
    initials: "-",
    name: "--",
    role: "Backend Developer",
    href: "#",
  },
];

export default function App() {
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-6"
      style={{ background: "#EEF1F6" }}
    >
      <div className="w-full max-w-2xl text-center">
        <span
          className="inline-block text-xs font-mono tracking-widest px-3 py-1 rounded-full border"
          style={{ color: "#6366F1", borderColor: "#C7CCF0" }}
        >
          ICE9 · KELOMPOK 9
        </span>

        <h1
          className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ color: "#1B2333" }}
        >
          Selamat datang 👋
        </h1>
        <p className="mt-2 text-sm sm:text-base" style={{ color: "#5B6478" }}>
          Pilih salah satu portofolio di bawah untuk melihat lebih lanjut
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {PORTFOLIOS.map((p, i) => (
            <a
              key={i}
              href={p.href}
              className="group rounded-xl border p-6 text-left transition-transform hover:-translate-y-1"
              style={{ background: "#FFFFFF", borderColor: "#DDE2F0" }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center font-mono text-sm font-semibold"
                style={{ background: "#6366F1", color: "#FFFFFF" }}
              >
                {p.initials}
              </div>

              <h2
                className="mt-4 text-lg font-semibold"
                style={{ color: "#1B2333" }}
              >
                {p.name}
              </h2>
              <p className="text-sm" style={{ color: "#5B6478" }}>
                {p.role}
              </p>

              <div
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium"
                style={{ color: "#6366F1" }}
              >
                Lihat portofolio
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Github size={18} style={{ color: "#9AA3B8" }} />
          <Linkedin size={18} style={{ color: "#9AA3B8" }} />
        </div>

        <p className="mt-6 text-xs font-mono" style={{ color: "#9AA3B8" }}>
          halaman lengkap akan diisi seiring proyek berkembang
        </p>
      </div>
    </div>
  );
}