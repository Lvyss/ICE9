import { useEffect } from "react";

const IMG = "/cbt-inklusif/";

/* ── gaya selaras dengan TanahkuPage & ICE9 liquid glass ── */
const h2 = { fontSize: "clamp(1.6rem,2.6vw,2.2rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.15, marginBottom: "1.2rem", marginTop: "3.5rem", scrollMarginTop: 96 };
const h3 = { fontSize: "1.15rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "0.7rem", marginTop: "2rem" };
const h4 = { fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.5rem", marginTop: "1.4rem" };
const p  = { fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" };
const li = { fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "0.5rem" };
const cap = { fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 6, marginBottom: 20 };
const rowBorder = "1px solid rgba(45,125,210,0.12)";

const H2 = ({ id, children }) => <h2 id={id} style={h2}>{children}</h2>;
const H3 = ({ children }) => <h3 style={h3}>{children}</h3>;
const H4 = ({ children }) => <h4 style={h4}>{children}</h4>;
const P = ({ children, style }) => <p style={{ ...p, ...style }}>{children}</p>;

const UL = ({ items }) => (
  <ul style={{ paddingLeft: 18, marginBottom: 16 }}>
    {items.map((t, i) => <li key={i} style={li}>{t}</li>)}
  </ul>
);

const OL = ({ items }) => (
  <ol style={{ paddingLeft: 20, marginBottom: 16 }}>
    {items.map((t, i) => <li key={i} style={li}>{t}</li>)}
  </ol>
);

const Callout = ({ children, tone = "note" }) => (
  <p style={{
    ...p,
    background: tone === "note" ? "rgba(255,235,150,0.35)" : "rgba(45,125,210,0.06)",
    border: tone === "note" ? "1px solid rgba(220,190,90,0.5)" : "1px solid rgba(45,125,210,0.2)",
    borderRadius: 12, padding: "14px 18px",
  }}>{children}</p>
);

const Quote = ({ children }) => (
  <blockquote style={{ ...p, borderLeft: "3px solid var(--accent)", paddingLeft: 16, fontStyle: "italic", marginLeft: 0 }}>
    {children}
  </blockquote>
);

const Kbd = ({ children }) => (
  <kbd style={{
    display: "inline-block",
    padding: "2px 7px",
    fontSize: "0.74rem",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
    fontWeight: 600,
    color: "var(--text-primary)",
    background: "rgba(255,255,255,0.8)",
    border: "1px solid rgba(45,125,210,0.25)",
    borderBottomWidth: 2,
    borderRadius: 6,
    lineHeight: 1.4,
  }}>{children}</kbd>
);

function Table({ head, rows, caption, fs = "0.8rem", boldFirst = true }) {
  return (
    <>
      <div
        className="overflow-x-auto lg-surface rounded-2xl"
        tabIndex={0}
        role="region"
        aria-label={caption}
      >
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: fs }}>
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr style={{ background: "rgba(45,125,210,0.08)" }}>
              {head.map((h) => (
                <th key={h} scope="col" style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-primary)", verticalAlign: "top" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ borderTop: rowBorder }}>
                {row.map((c, j) =>
                  j === 0 && boldFirst ? (
                    <th key={j} scope="row" style={{ padding: "10px 12px", textAlign: "left", color: "var(--text-primary)", fontWeight: 600, verticalAlign: "top", lineHeight: 1.6 }}>
                      {c}
                    </th>
                  ) : (
                    <td key={j} style={{ padding: "10px 12px", color: "var(--text-secondary)", fontWeight: 400, verticalAlign: "top", lineHeight: 1.6 }}>
                      {c}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={cap}>{caption}</p>
    </>
  );
}

function Stack({ items, accent = false }) {
  return (
    <div className="overflow-hidden lg-surface rounded-2xl" style={{ marginBottom: 16 }}>
      {items.map(([t, d], i) => (
        <div key={t} style={{ padding: "14px 20px", borderTop: i === 0 ? "none" : rowBorder }}>
          <p style={{ fontWeight: 600, fontSize: "0.88rem", color: accent ? "var(--accent)" : "var(--text-primary)", marginBottom: 4 }}>{t}</p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{d}</p>
        </div>
      ))}
    </div>
  );
}

function Figure({ file, caption }) {
  return (
    <figure style={{ margin: "1.5rem 0" }}>
      <div className="overflow-hidden lg-surface rounded-2xl" style={{ padding: 8 }}>
        <img
          src={IMG + file}
          alt={caption}
          loading="lazy"
          style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }}
        />
      </div>
      <figcaption style={{ ...cap, marginBottom: 0 }}>{caption}</figcaption>
    </figure>
  );
}

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" style={{ color: "var(--accent)", textDecoration: "underline", wordBreak: "break-word" }}>{children}</a>
);

/* ── data ── */
const DEMO = "https://cbt-inklusif-tunanetra.vercel.app/";

const META = [
  ["Mata kuliah", "UI/UX Desain"],
  ["Dosen pengampu", "Shofiyah Al Idrus, S.Pd, M.Pd"],
  ["Program studi", "S1 Pendidikan Teknik Informatika, Universitas Negeri Malang"],
  ["Kelompok 9", "Eka Nanda Susila · Ihsan Yusuf Adrian · Jihan Hisanah Zakiyah · Luigy M. C. Liem Saunoah"],
  ["Periode pengerjaan", "9 November – 12 Desember 2026"],
  ["Demo prototipe web", DEMO],
];

const HIGHLIGHTS = [
  ["6 / 6", "Tugas uji papan ketik berhasil", "T1–T6 selesai tanpa tetikus"],
  ["38", "Total tekan tombol", "Dari masuk hingga kumpulkan"],
  ["16,2 : 1", "Rasio kontras utama", "Melampaui WCAG 2.2 AAA"],
  ["50 × 58 px", "Ukuran target terkecil", "Di atas syarat 24 × 24 px"],
];

const NAV = [
  ["bab1", "1 · Overview"], ["bab2", "2 · Background"], ["bab3", "3 · Research"],
  ["bab4", "4 · Solution"], ["bab5", "5 · Testing"], ["penutup", "Future Impact"],
  ["pustaka", "Pustaka"], ["lampiran", "Lampiran"],
];

const PALETTE = [
  ["Biru kobalt", "#1D4CCC", "Primer", "Aksi utama, jawaban terpilih"],
  ["Biru lembut", "#E8EEFC", "Primer (latar)", "Latar pilihan jawaban terpilih"],
  ["Tinta", "#15171B", "Netral", "Teks utama dan garis tombol"],
  ["Kertas", "#F4F3EF", "Netral", "Latar halaman mode biasa"],
  ["Jingga tua", "#8F4500", "Status", "Penanda ragu-ragu dan waktu kritis"],
  ["Kontras: latar", "#000000", "Kontras tinggi", "Latar utama mode kontras tinggi"],
  ["Kontras: aksi", "#FFE100", "Kontras tinggi", "Tombol aksi kuning-hitam untuk low vision"],
  ["Kontras: fokus", "#00E5FF", "Kontras tinggi", "Garis tepi fokus 4 px (jarak 3 px)"],
];

const THEMES = [
  ["Mode Biasa", "#F4F3EF", "#15171B", "#1D4CCC", "Teks 16,2:1 · Tombol 7,1:1 · Fokus 6,4:1"],
  ["Mode Gelap", "#191C22", "#EEF0F3", "#93B2FF", "Teks 14,9:1 · Tombol 9,1:1"],
  ["Kontras Tinggi", "#000000", "#FFE100", "#00E5FF", "Tombol 16,0:1 · Garis fokus 13,7:1"],
];

const SHORTCUTS = [
  ["Panah atas / bawah", "Memilih jawaban"],
  ["Alt + Shift + N", "Soal berikutnya"],
  ["Alt + Shift + P", "Soal sebelumnya"],
  ["Alt + Shift + R", "Tandai atau lepas ragu-ragu"],
  ["Alt + Shift + D", "Buka daftar soal"],
  ["Alt + Shift + W", "Mendengar sisa waktu"],
  ["Alt + Shift + J", "Ringkasan jawaban"],
  ["Alt + Shift + S", "Bacakan ulang soal"],
  ["Alt + Shift + B", "Bacakan jawaban esai"],
  ["Alt + Shift + K", "Kumpulkan ujian"],
  ["Alt + Shift + H", "Bantuan pintasan"],
];

const FLOW_STEPS = [
  { step: "01", label: "Masuk", desc: "Nomor peserta & token berlabel lengkap" },
  { step: "02", label: "Orientasi & uji suara", desc: "Cek akomodasi & pintasan (waktu belum jalan)" },
  { step: "03", label: "Mulai ujian", desc: "Fokus pindah ke judul soal pertama" },
  { step: "04", label: "Dengar soal & pilih", desc: "Pilih jawaban dengan panah → “Jawaban tersimpan”" },
  { step: "05", label: "Tandai ragu?", desc: "Percabangan opsional via Alt+Shift+R", branch: true },
  { step: "06", label: "Soal berikutnya", desc: "Alt+Shift+N hingga seluruh soal selesai" },
  { step: "07", label: "Konfirmasi kumpulkan", desc: "Ada soal kosong? Buka langsung dari dialog", branch: true },
  { step: "08", label: "Selesai", desc: "Ringkasan pengiriman & fokus pada judul konfirmasi" },
];

function renderShortcutKeys(combo) {
  if (combo.includes("/")) {
    const [a, b] = combo.split("/").map((s) => s.trim());
    return <><Kbd>{a}</Kbd> <span style={{ color: "var(--text-muted)" }}>/</span> <Kbd>{b}</Kbd></>;
  }
  const parts = combo.split("+").map((s) => s.trim());
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {parts.map((part, idx) => (
        <span key={part} className="inline-flex items-center gap-1">
          {idx > 0 && <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>+</span>}
          <Kbd>{part}</Kbd>
        </span>
      ))}
    </span>
  );
}

export default function CbtInklusifPage({ onBack }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="px-6 pb-24 pt-28">
      <div className="max-w-4xl mx-auto">
        <button type="button" onClick={onBack} className="mb-10 btn-ghost" style={{ fontSize: "0.8rem" }}>
          ← Kembali ke Beranda
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div style={{ width: 32, height: 1, background: "var(--text-muted)" }} />
          <span className="label-sm">Detail Proyek · UI/UX Desain</span>
        </div>
        <h1 className="mb-6 display-xl" style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)" }}>
          CBT-INKLUSIF
        </h1>
        <p style={{ ...p, fontSize: "1.05rem", maxWidth: 680 }}>
          Perancangan aplikasi ujian berbasis komputer yang aksesibel bagi peserta tunanetra dan low vision — sepenuhnya dapat dijalankan lewat papan ketik, pembaca layar NVDA/JAWS, maupun suara bawaan.
        </p>

        {/* Hero showcase */}
        <Figure
          file="gambar-4.5-mathml.jpg"
          caption="Tampilan utama CBT Inklusif: lembar soal MathML, panel nomor soal berlabel non-warna, dan panel transkrip suara langsung"
        />

        {/* Ringkasan metrik uji */}
        <div className="grid grid-cols-2 gap-4 my-8 md:grid-cols-4">
          {HIGHLIGHTS.map(([val, title, sub]) => (
            <div key={title} className="p-5 lg-surface rounded-2xl">
              <p style={{ fontSize: "clamp(1.4rem,2.4vw,1.8rem)", fontWeight: 600, color: "var(--accent)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
                {val}
              </p>
              <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-primary)", marginTop: 8, lineHeight: 1.35 }}>
                {title}
              </p>
              <p style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: 4, lineHeight: 1.4 }}>
                {sub}
              </p>
            </div>
          ))}
        </div>

        {/* Meta proyek */}
        <div className="grid gap-6 p-8 my-10 lg-surface rounded-3xl md:grid-cols-2" style={{ fontSize: "0.88rem" }}>
          {META.map(([k, v]) => (
            <div key={k}>
              <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 4 }}>{k}</p>
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6, wordBreak: "break-word" }}>
                {v.startsWith("http") ? <A href={v}>{v}</A> : v}
              </p>
            </div>
          ))}
        </div>

        <Callout>
          <strong>Cara membaca laporan ini:</strong> laporan mengikuti alur design thinking — <em>Empathize, Define, Ideate, Prototype, Testing</em>. Bab 1 dan Bab 2 memadatkan gambaran produk serta latar belakang masalah, Bab 3 sampai Bab 5 menyajikan riset, perancangan antarmuka-suara, dan pengujian teknis WCAG 2.2, lalu ditutup dengan Future Impact dan Lampiran.
        </Callout>

        {/* Navigasi bab */}
        <nav aria-label="Navigasi bab laporan" className="flex flex-wrap gap-2 mt-2">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-ghost"
              style={{ fontSize: "0.78rem" }}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* ══════════ BAB 1 ══════════ */}
        <H2 id="bab1">Bab 1 — Project Overview</H2>

        <H3>1.1 Gambaran umum produk</H3>
        <P>
          <strong>CBT Inklusif</strong> adalah pengembangan dari aplikasi <em>computer-based test</em> (CBT) milik penulis yang dirancang agar peserta tunanetra dapat mengerjakan ujian secara mandiri tanpa bantuan pembaca soal dan penulis jawaban. Seluruh fungsi ujian — mulai dari membaca soal, memilih jawaban, berpindah soal, sampai mengumpulkan ujian — dapat dijalankan dengan papan ketik dan didengar melalui pembaca layar seperti <strong>NVDA</strong> atau <strong>JAWS</strong>. Bagi peserta yang belum terbiasa dengan pembaca layar, aplikasi menyediakan <strong>suara bawaan</strong>.
        </P>
        <P>
          Produk ini melayani tiga kelompok pengguna: <strong>peserta tunanetra dan low vision</strong> sebagai pengguna utama yang mengerjakan ujian; <strong>guru atau dosen</strong> yang menyusun soal aksesibel; serta <strong>admin dan pengawas</strong> yang mengatur akomodasi tiap peserta (seperti tambahan waktu). Prototipe pada laporan ini berfokus pada alur peserta, sedangkan alur guru dan admin dirancang sebagai rencana fitur tahap berikutnya.
        </P>

        <H4>Fitur inti</H4>
        <Stack items={[
          ["Orientasi sebelum ujian", "Halaman tanpa hitungan waktu yang memuat akomodasi peserta, susunan soal, daftar pintasan, dan uji suara."],
          ["Soal yang terbaca berurutan", "Setiap soal tersusun tetap: judul dan status, teks soal, gambar atau tabel, lalu pilihan jawaban. Fokus berpindah ke judul setiap kali soal berganti."],
          ["Pintasan papan ketik Alt+Shift", "Sebelas pintasan untuk berpindah soal, menandai ragu-ragu, mendengar sisa waktu, dan mengumpulkan ujian, tanpa bentrok dengan tombol navigasi NVDA."],
          ["Pengumuman status otomatis", "Konfirmasi “Jawaban C tersimpan”, peringatan waktu pada menit ke-15, 5, dan 1, serta ringkasan jawaban yang dapat diminta kapan saja."],
          ["Konten nonteks yang dapat diakses", "Grafik dengan deskripsi lengkap, tabel dengan judul baris dan kolom, serta rumus dalam MathML yang dapat dibaca per bagian."],
          ["Konfirmasi dua langkah sebelum mengumpulkan", "Dialog berisi jumlah soal terjawab, ragu-ragu, dan kosong, beserta tombol untuk langsung membuka soal yang belum selesai."],
          ["Pengaturan tampilan dan suara", "Tiga ukuran huruf, mode kontras tinggi kuning-hitam, dan suara bawaan dengan empat pilihan kecepatan."],
        ]} />

        <H3>1.2 Perjalanan proyek dari Empathize sampai Testing</H3>
        <P>Proyek mengikuti lima fase design thinking (Plattner, 2010). Lima kartu berikut memetakan tiap fase ke kegiatan dan bagian laporan.</P>
        <div className="grid gap-4 mt-4 md:grid-cols-2">
          {[
            ["1. Empathize", "Wawancara tiga mahasiswa FIP Universitas Negeri Malang, kajian regulasi, praktik UTBK, dan penelitian aksesibilitas ujian.", "Data primer & sekunder · Bab 3"],
            ["2. Define", "Pengelompokan temuan (affinity diagram), Point of View (POV), How Might We, dan pertanyaan riset.", "Sintesis masalah · Bab 3"],
            ["3. Ideate", "Daftar fitur, keputusan hal yang sengaja tidak dibuat, sitemap, dan alur pengguna.", "Keputusan desain · Bab 4"],
            ["4. Prototype", "Prototipe HTML interaktif yang berjalan dengan NVDA dan suara bawaan, ditayangkan lewat Vercel.", "Dapat diuji langsung · Bab 4"],
            ["5. Testing", "Uji enam tugas dengan papan ketik (Playwright), pemeriksaan rasio kontras dan ukuran target WCAG 2.2.", "Verifikasi teknis · Bab 5"],
          ].map(([f, d, b]) => (
            <div key={f} className="p-5 lg-surface rounded-2xl">
              <p style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--accent)", marginBottom: 4 }}>{f}</p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{d}</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 6 }}>{b}</p>
            </div>
          ))}
        </div>

        <H3>1.3 Durasi pengerjaan</H3>
        <Table
          head={["Waktu", "Kegiatan"]}
          fs="0.84rem"
          caption="Tabel 1.2 Linimasa proyek CBT Inklusif"
          rows={[
            ["9 November 2026", "Wawancara narasumber N1 di Perpustakaan Universitas Negeri Malang."],
            ["November 2026", "Wawancara narasumber N2 dan N3, penyusunan transkrip dan asumsi."],
            ["3–4 Desember 2026", "Kajian data sekunder, penyusunan daftar fitur, dan pembuatan prototipe pertama."],
            ["4 Desember 2026", "Perbaikan pertama: mengatasi suara bawaan yang tidak berbunyi saat ujian dimulai."],
            ["10–12 Desember 2026", "Analisis hasil wawancara, pengujian teknis Playwright & WCAG 2.2, perbaikan kedua, dan penyusunan laporan."],
          ]}
        />

        <H3>1.4 Peran tiap anggota</H3>
        <Table
          head={["Anggota", "Peran dan tanggung jawab"]}
          fs="0.84rem"
          caption="Tabel 1.3 Pembagian peran anggota Kelompok 9"
          rows={[
            ["Jihan Hisanah Zakiyah", "Koordinasi dan pelaksanaan wawancara, penyusunan transkrip dan asumsi."],
            ["Eka Nanda Susila", "Pelaksanaan wawancara dan penyusunan hasil wawancara."],
            ["Luigy M. C. Liem Saunoah", "Pelaksanaan wawancara dan penyusunan hasil wawancara."],
            ["Ihsan Yusuf Adrian", "Kajian data sekunder, analisis temuan, perancangan fitur dan interaksi, pembuatan dan pengujian prototipe, serta penyusunan laporan."],
          ]}
        />

        <H3>1.5 Tools yang digunakan</H3>
        <Table
          head={["Tool", "Kegunaan dalam proyek"]}
          fs="0.84rem"
          caption="Tabel 1.4 Tools yang digunakan sepanjang proyek"
          rows={[
            ["HTML, CSS, JavaScript", "Membangun prototipe interaktif. Prototipe dibuat dalam HTML, bukan Figma, karena pengalaman utama pengguna tunanetra berupa suara dan papan ketik, dan keduanya tidak dapat diuji pada prototipe Figma."],
            ["TurboScribe", "Mengubah rekaman wawancara menjadi transkrip tertulis."],
            ["NVDA", "Pembaca layar gratis untuk Windows, dipakai menguji prototipe seperti yang dialami peserta."],
            ["Claude", "Asisten untuk mencari dan merangkum data sekunder, menyusun draf fitur, menulis kode prototipe, dan merapikan struktur laporan. Keputusan akhir diambil oleh penyusun."],
            ["Playwright", "Menjalankan pengujian alur enam tugas dengan papan ketik secara otomatis (Bab 5)."],
            ["GitHub dan Vercel", "GitHub menyimpan kode prototipe; Vercel menayangkannya agar dapat dicoba lewat tautan."],
          ]}
        />

        {/* ══════════ BAB 2 ══════════ */}
        <H2 id="bab2">Bab 2 — Background</H2>
        <P>Bab ini memadatkan hasil riset pada fase Empathize dan Define. Rincian metode dan data tersedia di Bab 3.</P>

        <H3>2.1 Masalah di lapangan</H3>
        <P>
          Ujian berbasis komputer sudah menjadi bentuk umum ujian di sekolah dan perguruan tinggi. Bagi peserta tunanetra, CBT dapat membuat ujian lebih mandiri karena teks di layar dapat diubah menjadi suara — dengan syarat aplikasi CBT dibangun agar terbaca oleh pembaca layar.
        </P>
        <P>
          Di tingkat seleksi nasional, UTBK 2019 mulai memakai pembaca layar untuk peserta tunanetra; sebelumnya setiap peserta tunanetra didampingi dua pengawas (Suara Surabaya, 2019). Pada UTBK-SNBT 2025 tercatat <strong>72 peserta tunanetra</strong> dan <strong>292 peserta dengan disabilitas lain</strong> (Medcom, 2025). Pusat UTBK seperti UI dan Unesa menyediakan NVDA, ruang terpisah, serta reglet untuk berhitung (Antara, 2025a; 2025b).
        </P>
        <P>
          Meski demikian, masalah belum selesai. Unit Layanan Disabilitas UGM mencatat bahwa soal ujian belum sepenuhnya aksesibel bagi peserta netra: soal bergambar atau diagram perlu dinarasikan, dan peserta netra membutuhkan <strong>tambahan waktu sedikitnya 30 persen</strong> (UGM, 2026). Ada pula peserta tunanetra yang baru pertama kali memakai komputer saat UTBK (Unesa, 2025), sehingga tidak semua peserta mahir mengoperasikan pembaca layar. Dari sisi regulasi, <strong>UU Nomor 8 Tahun 2016</strong>, <strong>PP Nomor 13 Tahun 2020</strong>, dan <strong>Permendikbudristek Nomor 48 Tahun 2023</strong> mewajibkan satuan pendidikan menyediakan akomodasi yang layak dari PAUD formal hingga perguruan tinggi.
        </P>

        <H3>2.2 Yang dialami mahasiswa dan peserta</H3>
        <P>Wawancara dilakukan dengan tiga mahasiswa FIP Universitas Negeri Malang. Dua narasumber dari prodi Pendidikan Khusus (N1 dan N2) memiliki teman sekelas tunanetra dan membagikan pengamatan langsung mereka:</P>
        <UL items={[
          <><strong>Materi visual tidak sampai tanpa bantuan teman.</strong> Saat dosen menampilkan gambar di PPT, misalnya gambar bola gym, teman di sebelahnya yang menjelaskan isi gambar itu (N1). Mahasiswa tunanetra juga kesulitan jika dosen hanya mengandalkan PPT (N2).</>,
          <><strong>Masih bergantung pada pendamping.</strong> Pada beberapa pertemuan, mahasiswa tunanetra didampingi pendamping dari Gempita (N1) dan sering meminta bantuan teman untuk tugas (N2).</>,
          <><strong>Menulis di kertas melelahkan, padahal pembaca layar sudah dipakai.</strong> Menurut N1, temannya mengetik dengan pembaca layar yang menyuarakan setiap huruf yang diketik. N1 berharap tersedia media yang tidak menuntut menulis di kertas.</>,
          <><strong>Akomodasi ujian bergantung pada dosen.</strong> Sebagian dosen mengizinkan ujian lewat Google Form dengan fitur bantu di HP atau memakai Braille, serta menambah waktu menjadi 40–50 menit dibanding 30 menit bagi mahasiswa lain. Dosen lain tidak memberi akomodasi tersebut (N2).</>,
        ]} />

        <H3>2.3 Celah yang ditemukan</H3>
        <P>
          Platform ujian berskala besar sudah memiliki dukungan pembaca layar — misalnya Bluebook dari College Board yang memakai MathJax agar rumus terbaca pembaca layar dan braille display (College Board, t.t.). Namun kajian pengguna menunjukkan bahwa platform yang secara teknis memenuhi WCAG 2.2 tetap dapat menyulitkan peserta ketika pintasan papan ketik tidak berfungsi seperti biasa, kotak dialog sulit dinavigasi, atau judul soal tidak tersedia (CIDE, 2026).
        </P>
        <P>
          Di tingkat kelas, aplikasi CBT umumnya dirancang untuk peserta yang melihat layar: status soal ditandai warna, rumus berupa gambar, dan konfirmasi berupa pop-up visual. Akibatnya, akomodasi ujian bagi mahasiswa tunanetra masih bergantung pada kepekaan tiap dosen dan belum diatur oleh aplikasinya (N2).
        </P>
        <Quote>
          <strong>Rumusan masalah desain:</strong> Bagaimana merancang aplikasi CBT agar peserta tunanetra dapat memahami soal, menjawab, memeriksa ulang, dan mengumpulkan ujian secara mandiri dan tepat waktu, baik dengan pembaca layar maupun tanpanya?
        </Quote>

        {/* ══════════ BAB 3 ══════════ */}
        <H2 id="bab3">Bab 3 — Research (Empathize &amp; Define)</H2>
        <P>Bab ini memaparkan pendekatan riset, pengumpulan data primer dan sekunder, analisis kompetitor, sintesis temuan, hingga perumusan POV, How Might We, dan Research Question.</P>

        <H3>3.1 Pendekatan riset dan pengumpulan data</H3>
        <P>Riset memakai pendekatan <strong>kualitatif</strong>. Data primer diperoleh melalui wawancara semi-terstruktur, sedangkan data sekunder berasal dari regulasi, pemberitaan pelaksanaan UTBK, standar aksesibilitas WCAG 2.2, dan kajian pengguna.</P>

        <H4>3.1.1 Data primer (langsung ke pengguna)</H4>
        <Table
          head={["Aspek", "Keterangan"]}
          fs="0.82rem"
          caption="Tabel 3.1 Rincian pengumpulan data primer"
          rows={[
            ["Metode", "Wawancara semi-terstruktur tatap muka, direkam dengan izin narasumber, lalu ditranskrip dengan TurboScribe."],
            ["Narasumber", "Tiga mahasiswa FIP Universitas Negeri Malang. Dua di antaranya dari prodi Pendidikan Khusus (PLB) dan memiliki teman sekelas tunanetra."],
            ["Waktu & tempat", "November 2026. Wawancara N1 dilaksanakan pada 9 November 2026 di Perpustakaan UM."],
            ["Tujuan", "Mengetahui masalah perkuliahan di FIP, termasuk pemenuhan kebutuhan mahasiswa tunanetra dalam pembelajaran dan ujian."],
            ["Pedoman", "Delapan topik wawancara (Lampiran A). Analisis memakai bagian yang berkaitan dengan mahasiswa tunanetra."],
          ]}
        />

        <Table
          head={["Kode", "Program studi", "Semester", "Kaitan dengan peserta tunanetra"]}
          fs="0.82rem"
          caption="Tabel 3.2 Profil narasumber (nama disamarkan dengan kode dan inisial)"
          rows={[
            ["N1 (T)", "Pendidikan Khusus (PLB)", "5", "Memiliki teman sekelas tunanetra; mengikuti mata kuliah Braille."],
            ["N2 (M)", "Pendidikan Khusus (PLB)", "Tidak tercatat", "Memiliki teman tunanetra; mengamati akomodasi ujian dari dosen."],
            ["N3 (S)", "PGSD", "3", "Tidak ada. Dijadikan pembanding untuk masalah perkuliahan umum di FIP."],
          ]}
        />

        <H4>3.1.2 Data sekunder (tidak langsung ke pengguna)</H4>
        <Table
          head={["Sumber", "Dipakai untuk"]}
          fs="0.82rem"
          caption="Tabel 3.3 Sumber data sekunder"
          rows={[
            ["UU 8/2016, PP 13/2020, Permendikbudristek 48/2023", "Dasar kewajiban akomodasi yang layak dan peran Unit Layanan Disabilitas."],
            ["Pemberitaan UTBK 2019–2026 (Suara Surabaya, Medcom, Antara, Unesa, UGM)", "Jumlah peserta tunanetra, fasilitas yang disediakan, dan masalah yang masih ada."],
            ["WCAG 2.2 (W3C, 2023) dan daftar periksa WebAIM", "Kriteria teknis aksesibilitas, terutama papan ketik, konten nonteks, dan pengaturan waktu."],
            ["Kajian pengguna ujian daring (CIDE, 2026)", "Masalah nyata pengguna pembaca layar di platform ujian."],
            ["College Board (t.t.); DO-IT University of Washington", "Praktik rumus aksesibel, tambahan waktu, dan akomodasi ujian."],
          ]}
        />

        <H3>3.2 Competitive analysis</H3>
        <P>Perbandingan dilakukan antara praktik ujian kelas saat ini, UTBK-SNBT, Bluebook (College Board), dan rancangan CBT Inklusif.</P>
        <Table
          head={["Aspek", "Ujian kelas saat ini (N1, N2)", "UTBK-SNBT", "Bluebook (College Board)", "CBT Inklusif"]}
          caption="Tabel 3.4 Perbandingan fitur platform ujian"
          rows={[
            ["Dukungan pembaca layar", "Bergantung dosen; sebagian mengizinkan Google Form di HP", "NVDA di pusat UTBK tertentu", "Ya, pembaca layar pihak ketiga", "Ya, NVDA / JAWS"],
            ["Suara bawaan untuk pemula", "Tidak ada", "Tidak disebut", "Tersedia text-to-speech", "Ya, 4 pilihan kecepatan"],
            ["Rumus terbaca", "Tidak disebut", "Tidak disebut", "Ya, MathJax dan MathML", "Ya, MathML"],
            ["Deskripsi gambar", "Dijelaskan teman atau pendamping", "Belum sepenuhnya (UGM, 2026)", "Ya", "Ya, ringkas dan lengkap"],
            ["Tambahan waktu", "Sebagian dosen: 40–50 menit dari 30 menit", "Tidak disebut", "Ya, +50% untuk pembaca layar", "Ya, diatur per peserta"],
            ["Orientasi & pintasan", "Tidak ada", "Tidak disebut", "Tidak disebut", "Ya, sebelum waktu berjalan"],
          ]}
        />
        <P><strong>Kesimpulan:</strong> dukungan pembaca layar sudah ada di skala nasional dan internasional, tetapi ujian kelas sehari-hari masih bergantung pada kebijakan dosen, teman, dan pendamping. CBT Inklusif mengisi celah tersebut dengan halaman orientasi, suara bawaan, dan konfirmasi yang terbaca.</P>

        <H3>3.3 Analisis data per metode</H3>

        <H4>3.3.1 User interview</H4>
        <Table
          head={["Topik", "N1 (PLB)", "N2 (PLB)", "N3 (PGSD)"]}
          caption="Tabel 3.5 Ringkasan jawaban wawancara tiga mahasiswa FIP UM"
          rows={[
            ["Penyampaian materi", "Satu dosen mengajar lewat Zoom untuk tiga kelas sekaligus, kadang akhir pekan atau setelah pukul 17.00.", "Dosen mengajar daring dengan membaca PPT dan terkesan terburu-buru.", "Ceramah tanpa media; slide hanya dibaca."],
            ["Media belajar", "PPT, buku dosen, media konkret (bola gym, alat bantu jalan), poster isyarat, dan mata kuliah Braille.", "Lab PKH memiliki banyak alat, tetapi belum pernah dipakai narasumber.", "Dosen matematika membawa alat peraga."],
            ["Tugas & penilaian", "Instruksi tugas tidak jelas dan berubah di tengah jalan; tidak ada rubrik tertulis.", "Mini riset tanpa bimbingan; dinilai panitia mahasiswa tanpa patokan dari dosen.", "Informasi tugas berubah-ubah; penilaian sejawat rawan tidak objektif."],
            ["Mahasiswa tunanetra", "Gambar di PPT dijelaskan teman; ada pendamping dari Gempita; teman mengetik dengan pembaca layar.", "Kesulitan jika dosen hanya memakai PPT; sebagian dosen mengizinkan Google Form di HP, Braille, dan tambahan waktu.", "Tidak dibahas."],
            ["Harapan", "Rincian dan contoh tugas yang jelas; media yang memakai pembaca layar agar tidak perlu menulis di kertas.", "Pendampingan tugas, asisten dosen atau forum bimbingan.", "Informasi tugas konsisten; penilaian transparan."],
          ]}
        />
        <Quote>
          “...Dia kan nulis capek, kan? Kita dalam bentuk kertas nih, dia ketik... namanya itu Screen Reader. Jadi itu mengeluarkan suara...” — Narasumber N1 (PLB)
        </Quote>

        <H4>3.3.2 Affinity diagram</H4>
        <P>Pernyataan dari transkrip wawancara dan data sekunder dikelompokkan berdasarkan kemiripan makna menjadi empat tema utama:</P>
        <Table
          head={["Tema", "Bukti data sekunder", "Catatan narasumber"]}
          caption="Tabel 3.6 Affinity diagram dari data sekunder dan wawancara"
          rows={[
            ["Navigasi & orientasi", "Peserta sulit mengetahui posisi soal dan status jawaban; pintasan tidak berfungsi seperti biasa (CIDE, 2026).", "Belum muncul dalam wawancara."],
            ["Konten nonteks", "Gambar, diagram, dan rumus tidak terbaca tanpa narasi atau MathML (UGM, 2026; DO-IT, 2022).", "Gambar di PPT dijelaskan teman sebangku (N1); kesulitan jika dosen hanya memakai PPT (N2)."],
            ["Waktu", "Membaca dengan suara lebih lambat sehingga dibutuhkan tambahan waktu 30–50% (UGM, 2026; College Board).", "Sebagian dosen memberi 40–50 menit dari 30 menit (N2)."],
            ["Kemandirian", "Pembaca dan penulis jawaban membuat peserta bergantung pada orang lain (DO-IT, 2022).", "Pendamping dari Gempita (N1); sering meminta bantuan teman (N2); menulis di kertas melelahkan (N1)."],
          ]}
        />

        <H4>3.3.3 Hasil riset: temuan dasar perancangan</H4>
        <OL items={[
          <><strong>Status harus terdengar, tidak hanya terlihat.</strong> Warna pada kotak nomor soal tidak sampai ke peserta tunanetra; status perlu disebut dengan kata. <em>(Data sekunder)</em></>,
          <><strong>Pintasan tidak boleh bentrok dengan pembaca layar.</strong> Pintasan huruf tunggal sudah dipakai NVDA untuk navigasi cepat (WebAIM, t.t.). <em>(Data sekunder)</em></>,
          <><strong>Konten nonteks perlu padanan teks.</strong> Grafik membutuhkan deskripsi, tabel membutuhkan judul kolom, dan rumus perlu MathML. <em>(Data sekunder; N1, N2)</em></>,
          <><strong>Waktu harus dapat diatur per peserta.</strong> Besarnya tambahan waktu berbeda antarlembaga dan antardosen, sehingga tidak boleh dikunci di aplikasi. <em>(Data sekunder; N2)</em></>,
          <><strong>Tidak semua peserta mahir memakai pembaca layar.</strong> Aplikasi perlu suara bawaan dan kesempatan berlatih sebelum waktu berjalan. <em>(Data sekunder)</em></>,
          <><strong>Peserta ingin mandiri dan tidak harus menulis di kertas.</strong> Pembaca layar sudah dipakai mengetik, tetapi ujian kelas masih bergantung pada teman, pendamping, dan izin dosen. <em>(N1, N2)</em></>,
        ]} />

        <H3>3.4 POV, How Might We, dan Research Question</H3>

        <H4>3.4.1 Point of View (POV)</H4>
        <Table
          head={["Pengguna", "Kebutuhan", "Karena (insight)"]}
          caption="Tabel 3.7 Point of View"
          rows={[
            ["Peserta tunanetra pengguna NVDA", "Mengetahui posisi dan status setiap soal tanpa melihat layar", "Panel nomor soal hanya memakai warna dan tidak terbaca."],
            ["Peserta tunanetra yang jarang memakai komputer", "Berlatih dan mendengar soal tanpa harus menguasai pembaca layar", "Ada peserta yang baru pertama kali memakai komputer saat ujian."],
            ["Mahasiswa tunanetra di kelas", "Mengerjakan ujian tanpa menulis di kertas dan tanpa meminta bantuan teman", "Pembaca layar sudah dipakai untuk mengetik, tetapi akomodasi ujian bergantung pada dosen (N1, N2)."],
            ["Guru atau dosen pembuat soal", "Tahu soal mana yang tidak dapat diakses sebelum ujian", "Soal bergambar sering lolos tanpa deskripsi."],
          ]}
        />

        <H4>3.4.2 How Might We (HMW)</H4>
        <UL items={[
          "Bagaimana kita dapat membuat peserta selalu tahu posisi soal, status jawaban, dan sisa waktu hanya dari suara?",
          "Bagaimana kita dapat membuat grafik, tabel, dan rumus dapat dipahami tanpa penglihatan?",
          "Bagaimana kita dapat mencegah peserta mengumpulkan ujian dengan soal yang masih kosong?",
          "Bagaimana kita dapat menyiapkan peserta pemula sebelum waktu ujian berjalan?",
          "Bagaimana kita dapat membuat akomodasi ujian tidak lagi bergantung pada kepekaan tiap dosen?",
          "Bagaimana kita dapat membantu guru menghasilkan soal yang aksesibel sejak awal?",
        ]} />

        <H4>3.4.3 Research Question</H4>
        <OL items={[
          "Apakah peserta pengguna pembaca layar dapat menyelesaikan satu ujian dari masuk sampai mengumpulkan tanpa bantuan orang lain?",
          "Apakah status soal, peringatan waktu, dan konfirmasi jawaban terdengar jelas tanpa mengganggu pembacaan soal?",
          "Apakah deskripsi grafik, tabel, dan rumus cukup untuk menjawab soal dengan benar?",
          "Apakah halaman orientasi mengurangi kebingungan pada menit-menit awal ujian?",
        ]} />

        <H3>3.5 Keterbatasan data</H3>
        <Callout>
          <strong>Transparansi keterbatasan riset:</strong> pengalaman mahasiswa tunanetra diperoleh dari dua teman sekelasnya (N1 dan N2), bukan langsung dari mahasiswa tunanetra; pedoman wawancara membahas perkuliahan FIP secara umum sehingga kebutuhan navigasi ujian berasal dari data sekunder; dan N3 digunakan sebagai pembanding perkuliahan umum.
        </Callout>

        {/* ══════════ BAB 4 ══════════ */}
        <H2 id="bab4">Bab 4 — Solution (Ideate &amp; Prototype)</H2>
        <P>Bab ini memetakan temuan riset menjadi keputusan fitur, arsitektur informasi, alur pengguna, prinsip aksesibilitas WCAG 2.2, design system, mockup layar, dan rancangan suara.</P>

        <H3>4.1 Keputusan fitur</H3>
        <Table
          head={["Temuan", "Fitur pada prototipe"]}
          caption="Tabel 4.1 Pemetaan dari temuan riset ke fitur prototipe"
          rows={[
            ["Status harus terdengar", "Judul soal memuat status; tombol nomor soal memakai label “Soal 2, dijawab D, ditandai ragu-ragu”; pengumuman otomatis setiap jawaban tersimpan."],
            ["Pintasan tidak boleh bentrok", "Semua pintasan memakai kombinasi Alt+Shift; setiap pintasan juga tersedia sebagai tombol."],
            ["Konten nonteks perlu padanan", "Grafik dengan deskripsi ringkas dan lengkap, tabel HTML berjudul, rumus MathML dengan label bacaan."],
            ["Waktu diatur per peserta", "Profil akomodasi menampilkan tambahan waktu; peringatan pada menit ke-15, 5, dan 1; sisa waktu dapat didengar kapan saja."],
            ["Tidak semua peserta mahir", "Halaman orientasi, uji suara, dan pembaca soal bawaan dengan empat pilihan kecepatan."],
          ]}
        />

        <H4>Hal yang sengaja tidak dibuat</H4>
        <Stack items={[
          ["Pengumuman waktu setiap detik", "Pengumuman yang terlalu sering memotong pembacaan soal, sehingga waktu hanya diumumkan pada menit ke-15, 5, 1, atau saat diminta (Alt+Shift+W)."],
          ["Pintasan huruf tunggal", "Huruf seperti H, K, dan B sudah dipakai NVDA untuk melompat ke judul, tautan, dan tombol."],
          ["Mesin suara pengganti pembaca layar", "Peserta yang sudah terbiasa dengan NVDA tetap memakai pengaturan dan kecepatan mereka sendiri. Suara bawaan hanya sebagai cadangan."],
          ["Pengiriman otomatis tanpa konfirmasi", "Ujian hanya terkirim otomatis jika waktu habis; di luar itu peserta selalu melewati konfirmasi dua langkah."],
        ]} />

        <H3>4.2 Sitemap</H3>
        <P>Struktur halaman disusun datar dan mudah diprediksi agar pengguna pembaca layar tidak tersesat di dalam tingkatan menu yang dalam.</P>
        <div className="p-6 my-4 lg-surface rounded-2xl">
          <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 14 }}>
            CBT Inklusif — Alur Peserta (Prototipe Aktif)
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              ["1. Masuk", ["Nomor peserta & token berlabel lengkap"]],
              ["2. Orientasi", ["Akomodasi peserta", "Susunan soal", "Daftar pintasan", "Uji suara"]],
              ["3. Lembar Ujian", ["Soal 1–8 (PG, grafik, tabel, rumus MathML, adaptasi, esai)", "Panel nomor soal", "Dialog daftar soal dengan saringan", "Dialog bantuan pintasan", "Dialog tampilan dan suara", "Dialog konfirmasi kumpulkan"]],
              ["4. Selesai", ["Ringkasan pengiriman ujian"]],
            ].map(([title, children]) => (
              <div key={title} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.55)", border: "1px solid rgba(45,125,210,0.16)" }}>
                <p style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--text-primary)", marginBottom: 8 }}>{title}</p>
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {children.map((c) => (
                    <li key={c} style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 14, paddingTop: 12, borderTop: rowBorder }}>
            <strong>Rencana tahap berikutnya:</strong> halaman pembuat soal (pemeriksa aksesibilitas soal) dan halaman admin (profil akomodasi, perpanjangan waktu).
          </p>
        </div>
        <p style={cap}>Gambar 4.1 Sitemap prototipe CBT Inklusif</p>

        <H3>4.3 User flow</H3>
        <P>Alur utama peserta dirancang linear dengan dua percabangan penting yang dapat diambil bila diperlukan: menandai ragu-ragu dan memeriksa kembali soal kosong sebelum mengumpulkan.</P>
        <div className="grid gap-3 my-4 sm:grid-cols-2 lg:grid-cols-4">
          {FLOW_STEPS.map(({ step, label, desc, branch }) => (
            <div
              key={step}
              className="p-4 lg-surface rounded-2xl"
              style={branch ? { border: "1px dashed rgba(45,125,210,0.55)", background: "rgba(45,125,210,0.06)" } : undefined}
            >
              <div className="flex items-center justify-between mb-2">
                <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--accent)", fontFamily: "monospace" }}>{step}</span>
                {branch && (
                  <span style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--accent)", background: "rgba(45,125,210,0.12)", padding: "2px 7px", borderRadius: 999 }}>
                    Percabangan
                  </span>
                )}
              </div>
              <p style={{ fontWeight: 600, fontSize: "0.86rem", color: "var(--text-primary)", marginBottom: 4 }}>{label}</p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>{desc}</p>
            </div>
          ))}
        </div>
        <p style={cap}>Gambar 4.2 Alur utama peserta CBT Inklusif</p>

        <H3>4.4 Penerapan prinsip UI/UX dan aksesibilitas</H3>
        <Table
          head={["Prinsip", "Penerapan pada prototipe"]}
          caption="Tabel 4.2 Penerapan heuristik usability dan kriteria WCAG 2.2"
          rows={[
            ["Visibilitas status sistem", "Status pada judul soal, pengumuman “tersimpan”, penanda waktu tersimpan otomatis, dan peringatan waktu."],
            ["Pencegahan kesalahan", "Konfirmasi dua langkah; tombol yang pertama terfokus adalah “Kembali memeriksa”; ujian tidak dapat dikirim tanpa konfirmasi."],
            ["Konsistensi", "Susunan setiap soal sama; pola pintasan seragam (Alt+Shift); letak tombol navigasi tetap."],
            ["Pengenalan, bukan ingatan", "Daftar pintasan selalu dapat dibuka dengan Alt+Shift+H; label pintasan tertulis di samping tombol."],
            ["Fleksibilitas", "Pembaca layar atau suara bawaan; tiga ukuran huruf; mode kontras tinggi."],
            ["WCAG 1.1.1 Konten nonteks", "Gambar dan rumus memiliki padanan teks."],
            ["WCAG 1.4.1 Penggunaan warna", "Status nomor soal memakai huruf, tanda “?”, dan garis putus-putus selain warna."],
            ["WCAG 2.1.1 Papan ketik", "Seluruh fungsi dapat dijalankan tanpa tetikus."],
            ["WCAG 2.2.1 Pengaturan waktu", "Tambahan waktu per peserta dan peringatan sebelum waktu habis."],
            ["WCAG 2.4.3 Urutan fokus", "Fokus pindah ke judul soal saat soal berganti; fokus kembali ke tombol asal setelah dialog ditutup."],
            ["WCAG 2.5.8 Ukuran target", "Tombol dan pilihan jawaban sekitar 48 piksel atau lebih."],
            ["WCAG 4.1.3 Pesan status", "Pengumuman melalui live region tanpa memindahkan fokus."],
          ]}
        />

        <H3>4.5 Design system</H3>
        <P>Design system CBT Inklusif mengutamakan keterbacaan tinggi untuk pengguna <em>low vision</em>, pembedaan status non-warna, dan garis fokus yang sangat jelas di ketiga tema tampilan.</P>

        <div className="overflow-x-auto lg-surface rounded-2xl" tabIndex={0} role="region" aria-label="Tabel 4.3 Palet warna CBT Inklusif">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
            <caption className="sr-only">Tabel 4.3 Palet warna CBT Inklusif</caption>
            <thead>
              <tr style={{ background: "rgba(45,125,210,0.08)" }}>
                {["Nama", "Kode", "Peran", "Kegunaan"].map((h) => (
                  <th key={h} scope="col" style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-primary)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PALETTE.map(([name, hex, role, use]) => (
                <tr key={name} style={{ borderTop: rowBorder }}>
                  <th scope="row" style={{ padding: "10px 12px", textAlign: "left", color: "var(--text-primary)", fontWeight: 600, whiteSpace: "nowrap" }}>
                    <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 4, background: hex, border: "1px solid rgba(0,0,0,0.2)", marginRight: 8, verticalAlign: "-2px" }} />
                    {name}
                  </th>
                  <td style={{ padding: "10px 12px", color: "var(--text-secondary)", fontFamily: "monospace" }}>{hex}</td>
                  <td style={{ padding: "10px 12px", color: "var(--text-secondary)" }}>{role}</td>
                  <td style={{ padding: "10px 12px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={cap}>Tabel 4.3 Palet warna CBT Inklusif</p>

        {/* Pratinjau 3 tema */}
        <div className="grid gap-4 md:grid-cols-3" style={{ marginBottom: 8 }}>
          {THEMES.map(([name, bg, fg, accent, note]) => (
            <div key={name} className="p-5 rounded-2xl" style={{ background: bg, border: `2px solid ${accent}` }}>
              <p style={{ fontWeight: 700, fontSize: "0.95rem", color: fg, marginBottom: 6 }}>{name}</p>
              <p style={{ fontSize: "0.76rem", color: fg, opacity: 0.9, lineHeight: 1.6 }}>
                Latar <code>{bg}</code> · Aksen <code>{accent}</code>
              </p>
              <p style={{ fontSize: "0.76rem", color: fg, opacity: 0.85, marginTop: 6, lineHeight: 1.5 }}>{note}</p>
            </div>
          ))}
        </div>
        <p style={cap}>Tiga tema tampilan: Mode Biasa, Mode Gelap, dan Kontras Tinggi kuning-hitam</p>

        <UL items={[
          <><strong>Tipografi:</strong> Atkinson Hyperlegible (Braille Institute) yang membedakan bentuk huruf mirip seperti <code>I</code>, <code>l</code>, dan <code>1</code>. Ukuran dasar 17 px dan dapat diperbesar sampai 160%.</>,
          <><strong>Indikator fokus:</strong> garis tepi 4 px dengan jarak 3 px, berwarna biru (<code>#1D4CCC</code>) pada mode biasa dan sian (<code>#00E5FF</code>) pada mode kontras tinggi.</>,
          <><strong>Komponen inti:</strong> tombol utama &amp; sekunder, pilihan jawaban selebar baris dengan lingkaran huruf, label status, kotak nomor soal, dialog, dan panel transkrip suara.</>,
        ]} />

        <H3>4.6 Mockup dan prototipe</H3>
        <P>Enam tangkapan layar berikut diambil langsung dari prototipe HTML interaktif yang diuji menggunakan papan ketik dan pembaca layar NVDA.</P>

        <Figure file="gambar-4.3-masuk.jpg" caption="Gambar 4.3 Halaman masuk. Setiap isian memiliki label dan keterangan yang dibacakan pembaca layar." />
        <Figure file="gambar-4.4-orientasi.jpg" caption="Gambar 4.4 Halaman orientasi: akomodasi, susunan soal, dan daftar pintasan. Waktu belum berjalan." />
        <Figure file="gambar-4.5-mathml.jpg" caption="Gambar 4.5 Soal rumus dalam MathML. Pembaca layar membaca “tiga per empat ditambah satu per dua”, bukan nama berkas gambar." />
        <Figure file="gambar-4.6-konfirmasi.jpg" caption="Gambar 4.6 Dialog konfirmasi. Ringkasan dibacakan saat dialog terbuka, dan setiap soal yang belum selesai dapat langsung dibuka." />
        <Figure file="gambar-4.7-kontras-tinggi.jpg" caption="Gambar 4.7 Mode kontras tinggi kuning-hitam dengan huruf besar untuk peserta low vision." />
        <Figure file="gambar-4.8-layar-sempit.jpg" caption="Gambar 4.8 Tampilan layar sempit yang tetap menjaga urutan baca dan ukuran target." />

        <H3>4.7 Rancangan suara</H3>
        <P>Karena pengguna utama tidak melihat layar, kalimat yang dibacakan dirancang sama cermatnya dengan tampilan visual: pendek, informasi terpenting di depan, dan angka disebut lengkap.</P>
        <Table
          head={["Kejadian", "Yang dibacakan"]}
          caption="Tabel 4.4 Contoh pengumuman suara otomatis pada prototipe"
          rows={[
            ["Berhasil masuk", "“Selamat datang, Rani Puspita. Suara aplikasi aktif. Waktu ujian 30 menit, sudah termasuk tambahan 50 persen. Waktu belum berjalan.”"],
            ["Pindah soal", "“Soal 3 dari 8, belum dijawab.”"],
            ["Memilih jawaban", "“Jawaban C tersimpan.”"],
            ["Menandai ragu-ragu", "“Soal 2 ditandai ragu-ragu.”"],
            ["Sisa 5 menit", "“Perhatian, sisa waktu 5 menit. Jawaban kosong: 2 soal.”"],
            ["Membuka konfirmasi", "“Terjawab 7 dari 8 soal. Ragu-ragu 1. Belum dijawab 1. Soal kosong: nomor 6.”"],
          ]}
        />

        {/* Panel transkrip suara visual */}
        <div className="p-5 my-4 rounded-2xl" style={{ background: "#15171B", color: "#EEF0F3", border: "1px solid rgba(255,255,255,0.12)" }}>
          <p style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#93B2FF", marginBottom: 10 }}>
            Contoh Panel Transkrip Suara (Live Region)
          </p>
          <div className="flex flex-col gap-2" style={{ fontSize: "0.82rem", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", lineHeight: 1.6 }}>
            <p style={{ margin: 0 }}><span style={{ color: "#7da0bc" }}>22.09</span> <strong>Soal 4 dari 8, belum dijawab.</strong></p>
            <p style={{ margin: 0 }}><span style={{ color: "#7da0bc" }}>22.09</span> Soal 2 ditandai ragu-ragu.</p>
            <p style={{ margin: 0 }}><span style={{ color: "#7da0bc" }}>22.09</span> Jawaban D tersimpan.</p>
          </div>
        </div>

        <H3>4.8 Tautan prototipe</H3>
        <Callout tone="info">
          <strong>Demo prototipe web (Vercel):</strong> <A href={DEMO}>{DEMO}</A><br />
          Prototipe berupa satu berkas <code>index.html</code> interaktif yang dapat dicoba langsung di Chrome atau Firefox. Untuk pengalaman serupa peserta tunanetra, nyalakan <strong>NVDA</strong> lalu matikan pembaca soal bawaan di menu <em>Tampilan &amp; suara</em> agar suara tidak ganda. Data peserta dan soal pada prototipe adalah data contoh.
        </Callout>

        {/* ══════════ BAB 5 ══════════ */}
        <H2 id="bab5">Bab 5 — Testing</H2>
        <P>Pengujian pada tahap ini adalah pengujian teknis terhadap prototipe untuk memastikan seluruh alur benar-benar dapat dijalankan tanpa tetikus dan tanpa melihat layar sebelum diuji langsung oleh pengguna tunanetra.</P>

        <H3>5.1 Metode pengujian</H3>
        <Table
          head={["Pengujian", "Cara", "Acuan"]}
          caption="Tabel 5.1 Tiga jenis pengujian teknis"
          rows={[
            ["Uji tugas dengan papan ketik", "Enam tugas dijalankan otomatis dengan Playwright di Google Chrome, hanya memakai tombol papan ketik (Tab, Enter, panah, Esc, pintasan Alt+Shift). Setiap langkah mencatat elemen terfokus dan kalimat live region.", "WCAG 2.1.1, 2.4.3, 4.1.3"],
            ["Rasio kontras warna", "Rasio dihitung dengan rumus luminans relatif WCAG untuk setiap pasangan warna teks dan latar pada tiga tema.", "WCAG 1.4.3 (teks 4,5:1), 1.4.11 (nonteks 3:1)"],
            ["Ukuran target", "Lebar dan tinggi setiap tombol dan pilihan jawaban yang tampil diukur dalam piksel CSS.", "WCAG 2.5.8 (minimal 24 × 24 px)"],
          ]}
        />

        <H3>5.2 Hasil uji tugas</H3>
        <Table
          head={["No.", "Tugas", "Hasil", "Bukti dari log pengujian"]}
          caption="Tabel 5.2 Hasil uji enam tugas dengan papan ketik (Playwright)"
          rows={[
            ["T1", "Masuk dan mendengar informasi akomodasi.", "Berhasil", "Fokus pindah ke judul “Sebelum ujian dimulai”. Pengumuman memuat “Waktu ujian 30 menit, sudah termasuk tambahan 50 persen”."],
            ["T2", "Menjawab soal 1 lalu pindah ke soal 2.", "Berhasil", "Pengumuman “Jawaban B tersimpan.” Setelah Alt+Shift+N, fokus berada di judul “Soal 2 dari 8, belum dijawab”."],
            ["T3", "Menjawab soal grafik dari teks pengganti.", "Berhasil", "Teks pengganti grafik memuat keempat nilai tahun, sehingga jawaban C (2024 ke 2025) dapat ditentukan tanpa melihat grafik."],
            ["T4", "Menandai soal 3 ragu-ragu, lalu menemukannya lewat daftar soal.", "Berhasil", "Saringan “Ragu-ragu” hanya menampilkan “Soal 3: belum dijawab, ditandai ragu-ragu”. Memilih baris itu membuka soal 3 dan fokus berada di judulnya."],
            ["T5", "Mengetahui sisa waktu.", "Berhasil", "Alt+Shift+W menghasilkan pengumuman “Sisa waktu 29 menit 58 detik.”"],
            ["T6", "Mengumpulkan ujian setelah menyelesaikan soal kosong dari dialog.", "Berhasil", "Fokus pertama dialog jatuh pada “Kembali memeriksa”. Ringkasan menyebut nomor soal kosong. Setelah “Ya, kumpulkan”, fokus berada di judul “Jawaban Anda sudah terkirim”."],
          ]}
        />
        <P>
          Keenam tugas selesai dengan <strong>38 kali tekan tombol, tanpa tetikus</strong>. Dari halaman orientasi, tombol “Mulai ujian sekarang” dicapai dalam 3 kali tekan Tab. Tombol Esc menutup dialog dan mengembalikan fokus tepat ke tombol yang membukanya (“Daftar soal”).
        </P>

        <H3>5.3 Hasil pemeriksaan kontras dan ukuran target</H3>
        <Table
          head={["Pasangan warna", "Warna depan", "Latar", "Rasio", "Syarat"]}
          caption="Tabel 5.3 Rasio kontras warna di tiga tema (seluruhnya lolos WCAG AA & sebagian besar AAA)"
          rows={[
            ["Teks utama", "#15171B", "#F4F3EF", "16,2 : 1", "4,5 : 1"],
            ["Teks sekunder", "#4B5058", "#FFFFFF", "8,1 : 1", "4,5 : 1"],
            ["Teks tombol utama", "#FFFFFF", "#1D4CCC", "7,1 : 1", "4,5 : 1"],
            ["Label ragu-ragu", "#8F4500", "#FFFFFF", "7,0 : 1", "4,5 : 1"],
            ["Garis fokus", "#1D4CCC", "#F4F3EF", "6,4 : 1", "3 : 1"],
            ["Mode gelap: teks", "#EEF0F3", "#191C22", "14,9 : 1", "4,5 : 1"],
            ["Mode gelap: tombol utama", "#0A1022", "#93B2FF", "9,1 : 1", "4,5 : 1"],
            ["Kontras tinggi: tombol", "#000000", "#FFE100", "16,0 : 1", "4,5 : 1"],
            ["Kontras tinggi: garis fokus", "#00E5FF", "#000000", "13,7 : 1", "3 : 1"],
          ]}
        />
        <P>
          Semua pasangan warna melampaui syarat WCAG level AA dan sebagian besar melampaui level AAA (7:1). Pengukuran terhadap <strong>22 tombol dan pilihan jawaban</strong> menunjukkan target terkecil berukuran <strong>50 × 58 piksel</strong> (kotak nomor soal), jauh di atas batas minimal 24 × 24 piksel.
        </P>

        <H3>5.4 Iterasi yang sudah dilakukan</H3>
        <Table
          head={["Masalah", "Penyebab", "Perbaikan"]}
          caption="Tabel 5.4 Catatan iterasi berdasarkan temuan uji teknis"
          rows={[
            ["Suara tidak terdengar saat ujian dimulai, padahal uji suara di orientasi berbunyi.", "Pembaca soal bawaan semula nonaktif; pengumuman “ujian dimulai” memotong pembacaan soal pertama; Chrome memutus kalimat panjang.", "Suara bawaan aktif sejak awal; pengumuman dan soal pertama digabung; teks dibacakan per kalimat."],
            ["Pecahan pada pilihan jawaban terlalu kecil.", "Ukuran huruf MathML mengikuti ukuran teks biasa.", "Rumus pada pilihan jawaban diperbesar 1,45 kali."],
            ["Pengumuman saat masuk menyebut “Mode pembaca layar aktif”, padahal yang aktif suara bawaan.", "Kalimat belum diperbarui setelah perbaikan pertama. Ditemukan dari log uji T1.", "Kalimat diganti menjadi “Suara aplikasi aktif”."],
            ["Keterangan panel nomor soal menyebut “biru penuh”, padahal pada mode kontras tinggi warnanya kuning.", "Keterangan merujuk pada warna.", "Diganti menjadi “kotak terisi dan huruf”, yang benar pada semua tema."],
          ]}
        />

        <H3>5.5 Pengujian berikutnya</H3>
        <P>
          Pengujian teknis membuktikan alur ujian berjalan lancar dengan papan ketik dan pembaca layar. Langkah berikutnya adalah menguji keenam tugas yang sama bersama mahasiswa tunanetra pengguna pembaca layar (seperti teman sekelas N1 dan N2) memakai lembar observasi di Lampiran C dan kuesioner <em>System Usability Scale</em> (SUS) untuk menilai kejelasan kalimat pengumuman, kenyamanan urutan, dan waktu pengerjaan nyata.
        </P>

        {/* ══════════ PENUTUP ══════════ */}
        <H2 id="penutup">Penutup — Future Impact</H2>
        <P>
          Jika diterapkan, CBT Inklusif dapat mengurangi kebutuhan pendamping khusus pada setiap ujian — pada UTBK 2019, setiap peserta tunanetra semula membutuhkan dua pengawas (Suara Surabaya, 2019), dan di kelas mahasiswa tunanetra masih dibantu teman serta pendamping (N1, N2). Dengan CBT Inklusif, peserta memperoleh pengalaman ujian yang lebih mandiri dan akomodasi yang tidak bergantung pada kepekaan tiap dosen, sejalan dengan amanat akomodasi yang layak dalam <strong>Permendikbudristek Nomor 48 Tahun 2023</strong>.
        </P>

        <H3>Langkah pengembangan berikutnya</H3>
        <OL items={[
          <><strong>Halaman pembuat soal aksesibel:</strong> kolom wajib deskripsi gambar, penyunting rumus LaTeX yang diubah otomatis ke MathML, serta pemeriksa aksesibilitas sebelum ujian diterbitkan.</>,
          <><strong>Halaman admin akomodasi:</strong> profil akomodasi per peserta dan perpanjangan waktu saat ujian berlangsung beserta catatan perubahannya.</>,
          <><strong>Mode keamanan ramah pembaca layar:</strong> mekanisme penguncian ujian yang tetap mengizinkan pembaca layar seperti NVDA agar tidak ikut terblokir.</>,
          <><strong>Pengujian bersama mahasiswa tunanetra &amp; braille display:</strong> bekerja sama dengan Unit Layanan Disabilitas perguruan tinggi.</>,
          <><strong>Laporan pascaujian:</strong> identifikasi soal yang paling lama dikerjakan peserta tunanetra sebagai masukan perbaikan butir soal.</>,
        ]} />

        {/* ══════════ DAFTAR PUSTAKA ══════════ */}
        <H2 id="pustaka">Daftar Pustaka</H2>
        <ul style={{ paddingLeft: 0, listStyle: "none", marginBottom: 16 }}>
          {[
            "Antara. (2025a, April). UI wujudkan UTBK inklusif bagi 76 peserta difabel. https://jabar.antaranews.com/berita/603173/ui-wujudkan-utbk-inklusif-bagi-76-peserta-difabel",
            "Antara. (2025b). Sembilan calon mahasiswa disabilitas ikuti UTBK di Unesa. https://jatim.antaranews.com/berita/784293/sembilan-calon-mahasiswa-disabilitas-ikuti-utbk-di-unesa",
            "Center for Inclusive Design and Engineering [CIDE]. (2026, 2 Agustus). Beyond compliance: What real users reveal about online exams. University of Colorado Denver.",
            "College Board. (t.t.). MathJax. Bluebook. https://bluebook.collegeboard.org/students/accommodations-assistive-techology/mathjax",
            "DO-IT, University of Washington. (2022). How can math assessments be made accessible? https://www.washington.edu/doit/node/4589",
            "DO-IT, University of Washington. (t.t.). Test taking. https://www.washington.edu/doit/test-taking",
            "Idaho State Department of Education. (t.t.). Commonly requested accommodations (SAT).",
            "Medcom. (2025, 28 Mei). Selamat! Lebih dari 30% peserta difabel lolos UTBK-SNBT 2025.",
            "Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor 48 Tahun 2023 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas.",
            "Peraturan Pemerintah Nomor 13 Tahun 2020 tentang Akomodasi yang Layak untuk Peserta Didik Penyandang Disabilitas.",
            "Plattner, H. (2010). An introduction to design thinking process guide. Hasso Plattner Institute of Design at Stanford.",
            "Suara Surabaya. (2019). Metode screen reader digunakan untuk peserta tunanetra UTBK.",
            "Undang-Undang Nomor 8 Tahun 2016 tentang Penyandang Disabilitas.",
            "Universitas Gadjah Mada [UGM]. (2026). UGM fasilitasi 15 peserta disabilitas UTBK-SNBT.",
            "Universitas Negeri Surabaya [Unesa]. (2025, 24 April). Perjuangan dan harapan peserta disabilitas yang tes UTBK di Unesa.",
            "W3C. (2023). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/",
            "WebAIM. (t.t.). WebAIM's WCAG 2 checklist. https://webaim.org/standards/wcag/checklist",
          ].map((t, i) => (
            <li key={i} style={{ ...li, paddingLeft: 24, textIndent: -24, fontSize: "0.85rem", wordBreak: "break-word" }}>{t}</li>
          ))}
        </ul>
        <p style={cap}>Kutipan ditulis dengan gaya APA 7.</p>

        {/* ══════════ LAMPIRAN ══════════ */}
        <H2 id="lampiran">Lampiran</H2>

        <H3>Lampiran A — Pedoman wawancara</H3>
        <P>Wawancara dibuka dengan perkenalan, penjelasan tujuan, dan permohonan izin merekam. Pertanyaan disusun dalam delapan topik:</P>
        <OL items={[
          "Gambaran umum pengalaman belajar dan proses pembelajaran.",
          "Cara belajar, pengaturan waktu, dan media belajar.",
          "Akses materi dan informasi perkuliahan.",
          "Tugas, umpan balik, dan transparansi nilai.",
          "Interaksi dan bimbingan dengan dosen, asisten dosen, dan teman, termasuk pemenuhan kebutuhan mahasiswa berkebutuhan khusus.",
          "Sarana prasarana, administrasi, dan pelatihan fakultas.",
          "Kendala terbesar dan cara mengatasinya saat ini.",
          "Kebutuhan dan harapan terhadap solusi sistem atau aplikasi.",
        ]} />

        <H3>Lampiran B — Dokumentasi wawancara</H3>
        <P>Foto saat wawancara tidak diambil. Dokumentasi berupa bukti koordinasi dengan narasumber serta rekaman suara yang ditranskrip menggunakan TurboScribe.</P>
        <Figure file="gambar-b1-koordinasi.png" caption="Gambar B.1 Koordinasi waktu dan tempat wawancara N1, 9 November 2026." />
        <div className="grid gap-4 md:grid-cols-2">
          <Figure file="gambar-b2-transkrip-1.jpg" caption="Gambar B.2 Cuplikan transkrip N1, topik 1, beserta penanda berkas rekaman." />
          <Figure file="gambar-b3-transkrip-8.jpg" caption="Gambar B.3 Cuplikan transkrip N1, topik 8, tentang pembaca layar." />
        </div>

        <H3>Lampiran C — Lembar observasi untuk uji pengguna</H3>
        <Table
          head={["Tugas", "Hasil", "Waktu", "Titik ragu, kesalahan, dan ucapan penguji"]}
          caption="Hasil diisi dengan: berhasil, berhasil dengan bantuan, atau gagal."
          rows={["T1", "T2", "T3", "T4", "T5", "T6"].map((t) => [t, "", "", ""])}
        />

        <H3>Lampiran D — Daftar pintasan papan ketik</H3>
        <Table
          head={["Tombol", "Fungsi"]}
          fs="0.84rem"
          caption="Sebelas pintasan Alt+Shift beserta tombol panah yang tidak bentrok dengan NVDA"
          boldFirst={false}
          rows={SHORTCUTS.map(([combo, fn]) => [renderShortcutKeys(combo), fn])}
        />

        {/* CTA */}
        <div className="p-8 mt-16 text-center lg-surface rounded-3xl">
          <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Tertarik bekerja sama?</p>
          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginBottom: 20 }}>Kami terbuka untuk kolaborasi riset, desain aksesibel, dan pengembangan produk digital.</p>
          <button type="button" onClick={onBack} className="btn-primary" style={{ justifyContent: "center" }}>
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </main>
  );
}
