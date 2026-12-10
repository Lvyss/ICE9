import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   GAMBAR: simpan semua gambar di  public/tanahku/
   lalu pastikan nama file-nya sama dengan yang ada di bawah.
   Kalau file belum ada, otomatis tampil kotak placeholder.
   ───────────────────────────────────────────────────────────── */
const IMG = "/tanahku/";

/* ── gaya (sama seperti kode aslimu) ── */
const h2 = { fontSize: "clamp(1.6rem,2.6vw,2.2rem)", fontWeight: 300, letterSpacing: "-0.03em", color: "var(--text-primary)", lineHeight: 1.15, marginBottom: "1.2rem", marginTop: "3.5rem", scrollMarginTop: 96 };
const h3 = { fontSize: "1.15rem", fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.02em", marginBottom: "0.7rem", marginTop: "2rem" };
const h4 = { fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.5rem", marginTop: "1.4rem" };
const p  = { fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" };
const li = { fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "0.5rem" };
const cap = { fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 6, marginBottom: 20 };
const rowBorder = "1px solid rgba(45,125,210,0.12)";

/* ── komponen kecil ── */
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
  <p style={{ ...p, borderLeft: "3px solid var(--accent)", paddingLeft: 16, fontStyle: "italic" }}>{children}</p>
);

function Table({ head, rows, caption, fs = "0.8rem", boldFirst = true }) {
  return (
    <>
      <div className="overflow-x-auto lg-surface rounded-2xl">
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: fs }}>
          <thead>
            <tr style={{ background: "rgba(45,125,210,0.08)" }}>
              {head.map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-primary)", verticalAlign: "top" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ borderTop: rowBorder }}>
                {row.map((c, j) => (
                  <td key={j} style={{ padding: "10px 12px", color: j === 0 && boldFirst ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: j === 0 && boldFirst ? 600 : 400, verticalAlign: "top", lineHeight: 1.6 }}>{c}</td>
                ))}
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

function Figure({ file, caption, tall = false }) {
  return (
    <figure style={{ margin: "1.5rem 0" }}>
      <div className="overflow-hidden lg-surface rounded-2xl" style={{ padding: 8 }}>
        <img
          src={IMG + file}
          alt={caption}
          loading="lazy"
          style={{ width: "100%", height: "auto", display: "block", borderRadius: 12 }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
            const ph = e.currentTarget.nextElementSibling;
            if (ph) ph.style.display = "flex";
          }}
        />
        <div style={{
          display: "none", alignItems: "center", justifyContent: "center", textAlign: "center",
          minHeight: tall ? 360 : 200, padding: 20, borderRadius: 12,
          border: "1px dashed var(--text-muted)", color: "var(--text-muted)", fontSize: "0.78rem", lineHeight: 1.6,
        }}>
          Gambar belum dipasang<br />simpan sebagai <code>public/tanahku/{file}</code>
        </div>
      </div>
      <figcaption style={{ ...cap, marginBottom: 0 }}>{caption}</figcaption>
    </figure>
  );
}

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" style={{ color: "var(--accent)", textDecoration: "underline", wordBreak: "break-word" }}>{children}</a>
);

/* ── data ── */
const FIGMA = "https://www.figma.com/design/1cXKgOO3GChIZgHnsSrH0E/TANAHKU?t=uc4JgzmWctkpMMDu-1";
const DEMO = "https://tanahku-uiux.vercel.app/";

const META = [
  ["Mata kuliah", "UI/UX Desain"],
  ["Dosen pengampu", "Shofiyah Al Idrus, S.Pd, M.Pd"],
  ["Program studi", "Pendidikan Teknik Informatika, Universitas Negeri Malang"],
  ["Kelompok", "Eka Nanda Susila · Ihsan Yusuf Adrian · Jihan Hisanah Zakiyah · Luigy M. C. Liem Saunoah"],
  ["Periode pengerjaan", "25 November – 7 Desember 2026"],
  ["Prototipe Figma", FIGMA],
  ["Demo prototipe web", DEMO],
];

const NAV = [
  ["bab1", "1 · Overview"], ["bab2", "2 · Background"], ["bab3", "3 · Research"],
  ["bab4", "4 · Solution"], ["bab5", "5 · Testing"], ["penutup", "Future Impact"],
  ["pustaka", "Pustaka"], ["lampiran", "Lampiran"],
];

const PALETTE = [
  ["Hijau Daun", "#2E6B3A", "Primer", "Tombol aksi utama (Buat kartu, Mulai, WhatsApp), chip terpilih, logo."],
  ["Hijau Hutan", "#1F4D2A", "Primer (gelap)", "Teks dan garis tombol sekunder, teks tingkat Aman."],
  ["Kuning Jerami", "#E0A526", "Sekunder", "Penanda nomor isian pada form."],
  ["Biru Hujan", "#2B6E8E", "Sekunder", "Cincin fokus keyboard."],
  ["Bata", "#A12E14", "Sekunder", "Galat dan isian yang belum diisi."],
  ["Krem Padi", "#F4EEDD", "Netral", "Latar layar."],
  ["Kertas", "#FFFBF0", "Netral", "Latar kartu dan chip."],
  ["Pasir", "#D4C7A5", "Netral", "Garis dan batas."],
  ["Cokelat Tanah", "#5A4636", "Netral", "Teks bantu."],
  ["Tinta", "#2A2118", "Netral", "Teks utama."],
];

const LEVELS = [
  ["Aman", "#DCEBD3", "#1F4D2A", "Ikon centang, garis tipis penuh."],
  ["Perlu perhatian", "#F5E3A0", "#5C4200", "Ikon tanda seru dalam lingkaran, garis putus-putus."],
  ["Prioritas", "#F2CFC2", "#7A2410", "Ikon segitiga peringatan, garis ganda tebal."],
];

export default function TanahkuPage({ onBack }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main ref={sectionRef} className="px-6 pb-24 pt-28">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="mb-10 btn-ghost" style={{ fontSize: "0.8rem" }}>
          ← Kembali ke Beranda
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div style={{ width: 32, height: 1, background: "var(--text-muted)" }} />
          <span className="label-sm">Detail Proyek · UI/UX Desain</span>
        </div>
        <h1 className="mb-6 display-xl" style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)" }}>
          TANAHKU
        </h1>
        <p style={{ ...p, fontSize: "1.05rem", maxWidth: 640 }}>
          Kartu saran konservasi lahan untuk penyuluh dan petani lereng Bumiaji, Kota Batu.
        </p>

        {/* Hero gambar (opsional) */}
        <Figure file="hero-tanahku.jpg" caption="Tampilan utama TANAHKU: Beranda dan Kartu saran" />

        <div className="grid gap-6 p-8 my-12 lg-surface rounded-3xl md:grid-cols-2" style={{ fontSize: "0.88rem" }}>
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
          <strong>Cara membaca laporan ini:</strong> laporan mengikuti alur design thinking — <em>Empathize, Define, Ideate, Prototype, Testing</em>. Bab 1 dan Bab 2 adalah intisari, Bab 3 sampai Bab 5 memuat isi tiap fase, lalu ditutup dengan Future Impact. Rincian tambahan (instrumen, tabel aturan, lembar uji) ada di Lampiran.
        </Callout>

        {/* Navigasi bab */}
        <div className="flex flex-wrap gap-2 mt-2">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }}
              className="btn-ghost" style={{ fontSize: "0.78rem" }}>
              {label}
            </a>
          ))}
        </div>

        {/* ══════════ BAB 1 ══════════ */}
        <H2 id="bab1">Bab 1 — Project Overview</H2>

        <H3>1.1 Gambaran umum produk</H3>
        <P>
          <strong>TANAHKU</strong> adalah alat bantu berbasis web yang mengubah enam pilihan sederhana tentang kondisi lahan menjadi sebuah <strong>kartu saran konservasi</strong> satu halaman. Kartu itu memuat tingkat kondisi lahan (Aman, Perlu perhatian, atau Prioritas), skor, serta paling banyak tiga langkah tindakan yang diurutkan dari yang termurah. Kartu dapat dicetak atau dikirim lewat WhatsApp, dua kanal yang paling dekat dengan kebiasaan petani.
        </P>
        <P>
          Produk ini dirancang untuk dua kelompok pengguna. <strong>Penyuluh atau pendamping tani</strong> adalah pengguna langsung yang mengisi data di lapangan. <strong>Petani</strong> adalah penerima kartu yang membaca, menyimpan, dan meneruskan saran tersebut. Lokasi kajian adalah lereng pertanian di Kecamatan Bumiaji, Kota Batu, tempat longsor dan erosi pada musim hujan menjadi persoalan berulang.
        </P>

        <H4>Fitur inti</H4>
        <Stack items={[
          ["Form data lahan", "Enam isian berupa tombol pilihan: lokasi, kemiringan, model lahan, status lahan, rawan longsor, dan kondisi air. Tidak ada kolom ketik."],
          ["Mesin aturan", "Menghitung skor (maksimal 9) dari kemiringan, rawan longsor, dan kondisi air, lalu memilih tindakan dari tabel aturan T1 sampai T9. Tanpa AI."],
          ["Kartu saran", "Satu halaman: tingkat, skor, tiga langkah, catatan “Bicarakan dengan pemilik lahan” atau “Jangka panjang”, dan footer sumber."],
          ["Cetak dan WhatsApp", "Cetak A4 hitam putih atau simpan PDF, serta pratinjau pesan sebelum membuka WhatsApp."],
          ["Pustaka tindakan", "Daftar sembilan tindakan beserta kategori, biaya, kebutuhan izin pemilik, dan cara mengerjakan."],
        ]} />

        <H3>1.2 Perjalanan proyek dari Empathize sampai Testing</H3>
        <P>Proyek mengikuti lima fase design thinking (Plattner, 2010; Dam &amp; Siang, 2021). Gambar 1.1 memetakan tiap fase ke kegiatan dan bab laporan.</P>
        <Figure file="gambar 1.1.jpg" caption="Gambar 1.1 Alur design thinking pada proyek TANAHKU dan letaknya dalam laporan" />
        <div className="grid gap-4 mt-4 md:grid-cols-2">
          {[
            ["1. Empathize", "Wawancara tiga petani di Bumiaji (5 dan 6 Desember 2026), kajian literatur dan pemberitaan, analisis aplikasi sejenis.", "Data primer dan sekunder · Bab 3"],
            ["2. Define", "Affinity diagram, tiga POV statement, lima How Might We, empat Research Question.", "Turunan langsung dari data wawancara · Bab 3"],
            ["3. Ideate", "Sketsa low-fidelity, sitemap, user flow.", "Keputusan fitur dan hal yang sengaja tidak dibuat · Bab 4"],
            ["4. Prototype", "Mockup, design system, prototipe interaktif Figma, demo web di Vercel.", "Dapat dijalankan langsung · Bab 4"],
            ["5. Testing", "Uji kartu ke tiga petani (putaran 1), iterasi visual, rencana uji prototipe ke penyuluh (putaran 2).", "Putaran 2 belum dilaksanakan · Bab 5"],
          ].map(([f, d, b]) => (
            <div key={f} className="p-5 lg-surface rounded-2xl">
              <p style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--accent)", marginBottom: 4 }}>{f}</p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{d}</p>
              <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 6 }}>{b}</p>
            </div>
          ))}
        </div>

        <H3>1.3 Durasi pengerjaan</H3>
        <P>Proyek dikerjakan selama <strong>13 hari</strong>, dari <strong>25 November 2026</strong> sampai <strong>7 Desember 2026</strong>. Pengumpulan data lapangan dilakukan pada 5 Desember (dua narasumber) dan 6 Desember 2026 (satu narasumber).</P>

        <H3>1.4 Role tiap anggota</H3>
        <Table
          head={["Anggota", "Peran dan tanggung jawab"]}
          fs="0.85rem"
          caption="Pembagian peran anggota kelompok"
          rows={[
            ["Eka Nanda Susila", "Mengumpulkan data wawancara primer, membuat desain prototipe UI/UX, serta mockup dan user flow."],
            ["Ihsan Yusuf Adrian", "Mengumpulkan data wawancara primer dan menyusun rencana testing."],
            ["Jihan Hisanah Zakiyah", "Mengumpulkan data wawancara primer dan mencari serta meneliti data atau rujukan sekunder."],
            ["Luigy M. C. Liem Saunoah", "Mengumpulkan data wawancara primer dan menulis laporan."],
          ]}
        />

        <H3>1.5 Tools yang digunakan</H3>
        <Table
          head={["Tool", "Kegunaan dalam proyek"]}
          fs="0.85rem"
          caption="Tools proyek"
          rows={[
            ["Figma", "Membuat mockup, design system, dan prototipe interaktif. Tautan prototipe ada di bagian 4.10."],
            ["Claude", "Asisten untuk menyusun analisis data wawancara, merapikan draf desain dan struktur laporan, serta menulis kode demo prototipe. Seluruh keputusan akhir diambil oleh tim."],
            ["GitHub dan Vercel", "GitHub menyimpan kode demo prototipe web, Vercel menayangkannya agar dapat dicoba lewat tautan."],
          ]}
        />

        {/* ══════════ BAB 2 ══════════ */}
        <H2 id="bab2">Bab 2 — Background</H2>
        <P>Bab ini memadatkan hasil riset pada fase Empathize dan Define. Rincian metode dan data ada di Bab 3.</P>

        <H3>2.1 Masalah di lapangan</H3>
        <P>
          Kota Batu berada di kawasan pegunungan dan bencana hidrometeorologi menjadi persoalan yang berulang. Menurut data BPBD Kota Batu yang dilaporkan detikJatim (2025), pada 1 Januari sampai 11 November 2025 tercatat <strong>165 kejadian bencana</strong>, naik dari 122 kejadian sepanjang 2024. <strong>Longsor adalah jenis terbanyak</strong>: 98 kejadian pada 2025 (sekitar 59%) dibanding 56 kejadian pada 2024 (sekitar 46%).
        </P>
        <P>
          Di Kecamatan Bumiaji, pemberitaan awal April 2026 mengaitkan banjir luapan dan lumpur dengan lahan hulu yang tidak lagi memakai terasering. Wali Kota Batu menyebut banyak lahan pertanian di hulu tidak menggunakan sistem terasering (Pratama, 2026), sedangkan survei lapangan media menemukan sebagian besar petani sayur menanam pada bedengan searah lereng sehingga air mengalir langsung ke bawah dan lapisan tanah atas terkikis (Lanang, 2026). Kajian akademik juga mencatat sekitar <strong>2.092 hektare</strong> lahan di Bumiaji mengalami erosi di atas batas toleransi dan menganjurkan teras bangku, penanaman searah kontur, guludan, dan mulsa (Arum et al., 2017).
        </P>

        <H3>2.2 Yang dialami petani</H3>
        <P>Wawancara dengan tiga petani di Giripurno, Tulungrejo, dan Pandanrejo menunjukkan gambaran yang sejalan sekaligus lebih rinci:</P>
        <UL items={[
          <><strong>Masalah berbeda menurut lahan.</strong> Dua narasumber di lereng mengalami longsor dan erosi, satu narasumber di lahan landai mengalami genangan yang membusukkan akar sayur.</>,
          <><strong>Penanganan yang ada belum cukup.</strong> Sekat kecil, mulsa plastik, parit, rorak, dan terasering batu sudah dikenal, tetapi hujan berhari-hari tetap membuat sebagian lahan jebol.</>,
          <><strong>Hambatan utamanya biaya, lalu tenaga dan status sewa.</strong> Batu dan upah tukang mahal. Penyewa lahan hanya berani mengerjakan yang murah dan bisa dibongkar-pasang.</>,
          <><strong>WhatsApp dipakai setiap hari, tetapi kertas tetap dibutuhkan.</strong> Kertas dibawa ke kebun, dibagikan saat rapat kelompok, atau ditempel di gubuk.</>,
        ]} />

        <H3>2.3 Celah yang ditemukan</H3>
        <P>
          Aplikasi pertanian yang ditinjau umumnya berfokus pada informasi umum, forum, dan pemasaran hasil panen (detikInet, 2016). Pedoman pemerintah memang tersedia, misalnya Permentan Nomor 47/Permentan/OT.140/10/2006 tentang pedoman budidaya pertanian pada lahan pegunungan, tetapi berbentuk dokumen umum yang ditujukan bagi pengguna lahan, penyuluh, dan pembuat kebijakan (Kementerian Pertanian, 2006). Belum ditemukan alat yang menerjemahkan kondisi satu lahan menjadi tiga langkah praktis yang mempertimbangkan <strong>biaya dan status sewa</strong>, dalam bentuk yang mudah dicetak dan diteruskan.
        </P>
        <Quote>
          <strong>Rumusan masalah desain:</strong> Bagaimana membantu penyuluh dan petani lereng Bumiaji memperoleh langkah konservasi yang sesuai kondisi lahan, terjangkau, dan realistis bagi penyewa, dalam bentuk yang mudah dibaca, dicetak, dan dibagikan?
        </Quote>

        {/* ══════════ BAB 3 ══════════ */}
        <H2 id="bab3">Bab 3 — Research (Empathize &amp; Define)</H2>
        <P>Bab ini menjelaskan pendekatan riset, data yang dikumpulkan, cara data dianalisis, dan bagaimana temuan dirumuskan menjadi POV, How Might We, dan Research Question.</P>

        <H3>3.1 Pendekatan riset dan pengumpulan data</H3>
        <P>Riset memakai pendekatan <strong>kualitatif</strong>. Tidak ada pengumpulan data kuantitatif seperti survei berskala besar, sehingga bagian kuantitatif tidak dibahas. Angka yang muncul pada bab ini berasal dari data sekunder, misalnya statistik kebencanaan BPBD.</P>

        <H4>3.1.1 Data primer (langsung ke pengguna)</H4>
        <Table
          head={["Aspek", "Keterangan"]}
          fs="0.82rem"
          caption="Rincian pengumpulan data primer"
          rows={[
            ["Metode", "Wawancara tatap muka semi-terstruktur, direkam dan ditranskrip."],
            ["Narasumber", "Tiga petani di Kecamatan Bumiaji, Kota Batu, dipilih agar mewakili variasi lokasi, status lahan, dan keikutsertaan dalam kelompok tani (purposive sampling)."],
            ["Waktu", "5 Desember 2026 (Pak Nyoto dan Pak Slamet) dan 6 Desember 2026 (Bu Wiwik)."],
            ["Pewawancara", "Empat anggota kelompok terlibat dalam pengumpulan data."],
            ["Tujuan", "Memvalidasi masalah lahan, kebiasaan penanganan, kendala, dan kebiasaan digital (riset), serta menguji keterbacaan kartu (Bab 5)."],
            ["Pertanyaan", "Lima kelompok pertanyaan yang sama untuk semua narasumber (lihat Lampiran A). Empat kelompok pertama untuk riset, kelompok kelima adalah uji kartu yang dibahas sebagai Testing putaran 1 di Bab 5."],
          ]}
        />

        <Figure file="foto-wawancara.jpg" caption="Dokumentasi wawancara lapangan dengan petani Bumiaji (opsional)" />

        <Table
          head={["Narasumber", "Desa", "Usia", "Komoditas", "Status lahan", "Kelompok tani"]}
          fs="0.82rem"
          caption="Tabel 3.1 Profil narasumber"
          rows={[
            ["Pak Nyoto", "Giripurno (kawasan Sumbersari)", "52", "Sayur dan tanaman kebun", "Milik sendiri", "Belum ikut"],
            ["Pak Slamet Riyadi", "Tulungrejo", "54", "Apel dan sayur", "Milik sendiri", "Aktif"],
            ["Bu Wiwik Handayani", "Pandanrejo", "47", "Sayur dan bunga potong", "Sewa", "Belum ikut"],
          ]}
        />

        <H4>3.1.2 Data sekunder (tidak langsung ke pengguna)</H4>
        <Table
          head={["Sumber", "Dipakai untuk"]}
          fs="0.82rem"
          caption="Sumber data sekunder"
          rows={[
            ["Statistik kebencanaan BPBD Kota Batu (detikJatim, 2025)", "Mengukur seberapa sering longsor terjadi."],
            ["Pemberitaan banjir dan lumpur Bumiaji (Lanang, 2026; Pratama, 2026)", "Memahami penyebab di lapangan: hilangnya terasering dan pergeseran ke sayuran."],
            ["Skripsi perencanaan pertanian konservasi Bumiaji (Arum et al., 2017)", "Dasar teknik konservasi yang dianjurkan dan luas erosi."],
            ["Permentan 47/2006 tentang budidaya pertanian lahan pegunungan", "Acuan resmi yang menjadi arah isi tabel aturan."],
            ["Analisis aplikasi sejenis (detikInet, 2016)", "Competitive analysis, bagian 3.2."],
          ]}
        />

        <H3>3.2 Competitive analysis</H3>
        <P>Tinjauan dilakukan pada lima aplikasi lokal untuk petani digital yang diulas detikInet (2016). Karena sumbernya berusia sepuluh tahun, tabel di bawah hanya membandingkan <strong>fitur yang diberitakan</strong> dan belum memeriksa versi terbaru tiap aplikasi.</P>
        <Table
          head={["Aspek", "Petani", "TaniHub / LimaKilo / PantauHarga", "TANAHKU"]}
          caption="Tabel 3.2 Perbandingan fitur"
          rows={[
            ["Fokus utama", "Informasi masalah dan solusi, forum, berita agribisnis, toko, pelaporan pupuk dan panen.", "Pemasaran dan harga hasil panen.", "Saran konservasi untuk satu lahan."],
            ["Saran berdasarkan kondisi lahan", "Tidak disebut.", "Tidak ada.", "Ya, dari enam isian dan tabel aturan."],
            ["Mempertimbangkan biaya dan lahan sewa", "Tidak disebut.", "Tidak ada.", "Ya."],
            ["Keluaran dapat dicetak", "Tidak disebut.", "Tidak disebut.", "Ya, A4 hitam putih."],
            ["Perlu akun atau login", "Tidak disebut.", "Umumnya transaksi.", "Tidak."],
          ]}
        />
        <P><strong>Kesimpulan:</strong> dari fitur yang diberitakan, aplikasi tersebut tidak berfokus pada konservasi lahan. Alternatif non-digital yang paling mendekati adalah pedoman pemerintah berbentuk dokumen (Kementerian Pertanian, 2006), yang berisi pengetahuan lengkap tetapi tidak mempersonalisasi saran per lahan. Di situlah ruang yang diisi TANAHKU.</P>

        <H3>3.3 Analisis data per metode</H3>

        <H4>3.3.1 User interview</H4>
        <P>Tabel 3.3 merangkum jawaban tiap narasumber pada empat kelompok pertanyaan riset. Jawaban atas uji kartu (kelompok kelima) dibahas di Bab 5. Jawaban lengkap tersimpan pada transkrip tim.</P>
        <Table
          head={["Pertanyaan", "Pak Nyoto (Giripurno)", "Pak Slamet (Tulungrejo)", "Bu Wiwik (Pandanrejo)"]}
          caption="Tabel 3.3 Ringkasan jawaban wawancara"
          rows={[
            ["1. Masalah paling sering", "Longsor, terutama di kebun. Tanah hanyut terbawa air, tanaman rusak.", "Tanah tergerus di lereng kebun apel. Longsor kecil di tebing tiap musim hujan, longsor besar jarang.", "Genangan di lahan landai, akar sayur busuk. Longsor lebih di kebun atas."],
            ["2. Penanganan sekarang", "Sekat kecil di lahan dan mulsa plastik (untuk lombok). Belum kuat saat hujan terus-menerus. Terasering belum dipakai.", "Terasering sederhana dari tumpukan batu, rorak di sela pohon apel, daun kering sebagai mulsa. Hujan deras berhari-hari masih menjebol sebagian.", "Parit kecil di pinggir bedengan dan mulsa plastik untuk cabai. Terasering dan lubang resapan belum pernah, takut air makin menumpuk."],
            ["3. Kendala", "Biaya (batu, tukang), lalu tenaga saat musim tanam. Banyak petani lain menyewa. Maunya yang murah dan bisa dikerjakan sendiri.", "Biaya. Mencicil tiap habis panen. Tenaga masih bisa gotong royong. Lahan sewa lebih berat.", "Status sewa dihitung per tahun, hanya berani yang murah dan bisa dibongkar-pasang. Biaya nomor dua."],
            ["4. Kebiasaan digital", "WA tiap hari, tidak bisa aplikasi ribet. Ingin kertas dan WA sekaligus.", "WA aktif di grup kelompok tani. Kertas berguna saat rapat.", "HP untuk telepon dan jualan lewat WA. Malas membaca panjang di HP. Lebih suka kertas ditempel di dinding gubuk."],
          ]}
        />

        <H4>3.3.2 Affinity diagram</H4>
        <P>Pernyataan penting dari transkrip ditulis sebagai catatan tempel, lalu dikelompokkan berdasarkan kemiripan makna menjadi empat tema. Inisial nama narasumber dicantumkan agar asal catatan tetap dapat ditelusuri.</P>
        <Figure file="gambar 3.1.jpg" caption="Gambar 3.1 Affinity diagram hasil wawancara tiga petani Bumiaji" tall />
        <Stack items={[
          ["Masalah di lahan", "Masalahnya tidak tunggal. Lahan miring bermasalah longsor dan erosi, lahan landai bermasalah genangan. Tanaman sayur paling rentan."],
          ["Cara penanganan sekarang", "Petani sudah punya akal sendiri (sekat, mulsa, parit, rorak, teras batu), tetapi belum tahan hujan ekstrem. Praktik terbaik ada pada petani yang aktif di kelompok tani."],
          ["Kendala", "Biaya adalah hambatan utama, status sewa membuat tindakan permanen tidak masuk akal."],
          ["Kebiasaan digital", "WhatsApp nyaman, aplikasi rumit tidak. Kertas punya fungsi sosial: dibawa ke kebun, dibagi saat rapat, ditempel."],
        ]} />

        <H4>3.3.3 Hasil observasi</H4>
        <P>Wawancara dilakukan di lokasi sehingga tim dapat mencatat praktik penanganan yang diceritakan dan kondisi lahan yang dibahas. Tabel 3.4 merangkum praktik yang ditemui. Istilah petani dan istilah teknis sering berbeda, jadi pemetaan ke tabel aturan TANAHKU dicantumkan sebagai <strong>dugaan yang perlu dikonfirmasi ke penyuluh</strong>.</P>
        <Table
          head={["Praktik di lapangan", "Pengguna", "Padanan tindakan", "Catatan"]}
          caption="Tabel 3.4 Praktik penanganan yang ditemui dan padanannya pada tabel aturan"
          rows={[
            ["Sekat kecil di lahan", "Pak Nyoto", "T6 Guludan searah kontur (dugaan)", "Menurut narasumber, tanpa sekat air meresap, dengan sekat air menggenang dulu. Perlu diverifikasi."],
            ["Mulsa plastik", "Pak Nyoto, Bu Wiwik", "T2 Mulsa", "Dipakai pada lombok dan cabai. TANAHKU saat ini menyebut jerami dan daun kering."],
            ["Terasering batu", "Pak Slamet", "T7 Terasering", "Dikerjakan mencicil, sebagian demi sebagian setelah panen."],
            ["Rorak", "Pak Slamet", "T4 Rorak", "Dibuat di sela pohon apel untuk menampung air."],
            ["Daun kering sebagai mulsa", "Pak Slamet", "T2 Mulsa", "Menutup tanah di bawah pohon."],
            ["Parit kecil di tepi bedengan", "Bu Wiwik", "T8 Parit pembuang genangan", "Dipilih karena murah dan bisa dibongkar-pasang."],
          ]}
        />

        <H4>3.3.4 Hasil riset: lima temuan dasar perancangan</H4>
        <OL items={[
          <><strong>Masalah lahan tidak tunggal.</strong> Longsor dan erosi dominan di lereng, genangan muncul di lahan landai. Alat yang hanya membahas longsor akan meleset bagi sebagian petani (Bu Wiwik).</>,
          <><strong>Biaya adalah penentu.</strong> Saran yang tidak mempertimbangkan biaya cenderung tidak dikerjakan. Petani ingin yang murah dan bisa dikerjakan sendiri.</>,
          <><strong>Status sewa mengubah saran.</strong> Penyewa tidak berani menginvestasikan tindakan permanen, dan tindakan yang memerlukan izin pemilik perlu dipisahkan.</>,
          <><strong>Kertas dan WhatsApp dibutuhkan bersamaan.</strong> Keduanya punya fungsi berbeda, dan antarmuka yang rumit ditolak.</>,
          <><strong>Membaca panjang di layar HP melelahkan.</strong> Bu Wiwik malas membaca tulisan panjang di HP karena matanya capek, sehingga isi saran harus ringkas dan tersedia dalam bentuk cetak.</>,
        ]} />

        <H3>3.4 Define: dari temuan ke rumusan masalah</H3>

        <H4>3.4.1 POV statement</H4>
        <P>POV (Point of View) merumuskan pengguna, kebutuhan, dan alasan dalam satu kalimat. POV 3 adalah hipotesis tentang penyuluh dan harus divalidasi pada wawancara berikutnya.</P>
        <Stack accent items={[
          ["POV 1 · Petani sayur di lereng", "Petani sayur di lereng Bumiaji membutuhkan cara untuk mengetahui langkah konservasi yang sesuai dengan kondisi lahannya, karena penanganan yang mereka lakukan sendiri belum tahan hujan ekstrem dan mereka tidak punya alat ukur untuk menilai lahannya."],
          ["POV 2 · Petani penyewa lahan", "Petani penyewa lahan membutuhkan saran yang murah, tidak permanen, dan jelas mana yang perlu izin pemilik, karena kontrak sewa per tahun membuat mereka ragu mengeluarkan biaya besar untuk lahan yang bukan milik mereka."],
          ["POV 3 (hipotesis) · Penyuluh atau pendamping", "Penyuluh membutuhkan cara cepat menyusun saran per lahan yang dapat langsung diserahkan ke petani, karena saran yang berbentuk dokumen umum sulit disesuaikan satu per satu di lapangan."],
        ]} />

        <H4>3.4.2 How Might We (HMW)</H4>
        <P>Tiap POV diubah menjadi pertanyaan peluang yang terbuka.</P>
        <Table
          head={["No", "How Might We", "Berasal dari"]}
          caption="Tabel How Might We"
          rows={[
            ["HMW 1", "Bagaimana kita dapat membantu pengguna menilai kondisi lahan dan memperoleh saran tanpa alat ukur dan tanpa mengetik?", "POV 1, POV 3, temuan 4"],
            ["HMW 2", "Bagaimana kita dapat memastikan saran tetap terjangkau dan dapat dikerjakan sendiri oleh petani?", "POV 1, temuan 2"],
            ["HMW 3", "Bagaimana kita dapat membedakan saran untuk lahan sewa dan lahan milik tanpa membuat penyewa merasa diabaikan?", "POV 2, temuan 3"],
            ["HMW 4", "Bagaimana kita dapat menyajikan saran agar mudah dibaca oleh petani berbagai usia dan mudah dibagikan lewat kertas dan WhatsApp?", "POV 1, POV 3, temuan 4 dan 5"],
            ["HMW 5", "Bagaimana kita dapat mencakup masalah genangan dan kondisi lahan non-lereng, bukan hanya longsor dan erosi?", "Temuan 1"],
          ]}
        />

        <H4>3.4.3 Research Question</H4>
        <P>Research Question dirumuskan dari HMW sehingga dapat dijawab melalui desain dan pengujian.</P>
        <Table
          head={["No", "Research Question", "Dari", "Dijawab di"]}
          caption="Tabel Research Question"
          rows={[
            ["RQ 1", "Bagaimana rancangan kartu saran konservasi lahan yang dapat dipahami petani lereng Bumiaji tanpa penjelasan tambahan?", "HMW 1, 4", "Bab 4 dan Bab 5"],
            ["RQ 2", "Bagaimana rancangan form dan mesin aturan yang menghasilkan saran terjangkau dan membedakan lahan sewa dengan lahan milik?", "HMW 2, 3", "Bab 4"],
            ["RQ 3", "Bagaimana kartu dapat dibagikan melalui kanal yang biasa dipakai petani, yaitu kertas dan WhatsApp, tanpa kehilangan keterbacaan?", "HMW 4", "Bab 4 dan Bab 5"],
            ["RQ 4", "Sejauh mana saran dari kartu relevan bagi petani dengan masalah genangan, bukan hanya longsor dan erosi?", "HMW 5", "Bab 5 (iterasi)"],
          ]}
        />

        {/* ══════════ BAB 4 ══════════ */}
        <H2 id="bab4">Bab 4 — Solution (Ideate &amp; Prototype)</H2>
        <P>Bab ini menjelaskan bagaimana temuan riset diterjemahkan menjadi rancangan: dari sketsa, mockup, design system, sitemap, dan user flow, sampai prototipe yang dapat dijalankan.</P>

        <H3>4.1 Dari riset ke keputusan desain</H3>
        <P>Sebelum menggambar, tim menurunkan temuan riset menjadi keputusan fitur. Tabel 4.1 menunjukkan jejaknya sehingga setiap elemen antarmuka dapat dilacak ke alasannya.</P>
        <Table
          head={["Temuan riset", "Keputusan desain", "Wujud di antarmuka"]}
          caption="Tabel 4.1 Jejak temuan riset ke keputusan desain"
          rows={[
            ["Aplikasi rumit ditolak, baca panjang di HP melelahkan", "Semua isian berupa tombol pilihan, satu layar, tanpa login, tanpa peta.", "Form enam isian dengan chip besar."],
            ["Petani tidak punya alat ukur", "Kemiringan dijelaskan lewat rasa saat berjalan, bukan persen.", "Teks bantu “Curam: harus berpegangan saat naik” dan ikon lereng mini."],
            ["Biaya adalah penentu", "Saran diurutkan dari termurah dan biaya ditulis sebagai kategori.", "Rp, Rp Rp, Rp Rp Rp pada tiap langkah."],
            ["Status sewa mengubah saran", "Tindakan yang butuh izin pemilik dipisah ke catatan.", "Kotak “Bicarakan dengan pemilik lahan”."],
            ["Kertas dan WhatsApp sama-sama dibutuhkan", "Kartu satu halaman yang bisa dicetak dan dikirim.", "Tombol WhatsApp dengan pratinjau, tampilan cetak A4."],
            ["Masalah tidak hanya longsor", "Tabel aturan memuat kategori longsor, erosi, dan air.", "Lencana kategori dan Pustaka tindakan."],
            ["Ketidaktahuan itu wajar", "“Tidak tahu” menjadi pilihan resmi pada rawan longsor.", "Kartu menyarankan cek ke penyuluh."],
          ]}
        />

        <H4>Hal yang sengaja tidak dibuat</H4>
        <P>Keputusan membatasi fitur sama pentingnya dengan keputusan menambah fitur, agar produk tetap sederhana dan sesuai kebutuhan lapangan.</P>
        <Table
          head={["Tidak dibuat", "Alasan", "Bisa dipertimbangkan jika"]}
          caption="Batasan fitur yang disengaja"
          rows={[
            ["Login, akun, database", "Tidak perlu untuk membuat satu kartu. Nol hambatan masuk.", "Pendamping butuh riwayat lahan."],
            ["Peta atau GPS", "Menambah kerumitan dan butuh internet.", "Lokasi presisi ternyata penting."],
            ["AI atau model prediksi", "Saran harus bersumber dari aturan pedoman yang bisa diperiksa, bukan tebakan.", "Tidak direncanakan."],
            ["Peringatan hujan atau longsor real-time", "Butuh data eksternal dan sensor.", "Batasan boleh dibuka setelah validasi lapangan."],
            ["Hitungan biaya rupiah", "Butuh data harga yang valid.", "Ada data harga lokal yang bisa dipertanggungjawabkan."],
          ]}
        />

        <H3>4.2 Sketsa low-fidelity</H3>
        <P>Tahap Ideate dimulai dari sketsa agar fokus pada struktur dan urutan, bukan warna atau huruf. Empat layar inti disketsa: Beranda, Form, Kartu, dan Pustaka tindakan. Kotak abu-abu mewakili teks dan gambar, tombol utama diberi isian lebih gelap.</P>
        <Figure file="gambar 4.1.jpg" caption="Gambar 4.1 Sketsa low-fidelity empat layar inti" />
        <Table
          head={["Sketsa", "Keputusan yang diambil"]}
          fs="0.82rem"
          caption="Keputusan dari tiap sketsa"
          rows={[
            ["Beranda", "Satu pesan, satu tombol besar. Ilustrasi di atas, tombol aksi di dasar layar agar terjangkau ibu jari."],
            ["Form", "Semua isian dalam satu layar yang bisa digulir, progres “4 dari 6 terisi”, tombol Buat kartu menempel di dasar."],
            ["Kartu", "Urutan baca: tingkat dulu (paling penting), lalu tiga langkah, lalu catatan pemilik lahan, lalu footer. Aksi berbagi di dasar."],
            ["Pustaka", "Daftar vertikal dengan filter kategori di atas. Setiap baris dapat disentuh untuk melihat detail."],
          ]}
        />

        <H3>4.3 Mockup</H3>
        <P>Sketsa diubah menjadi mockup resolusi tinggi dengan warna, huruf, dan ikon dari design system (bagian 4.4). Ukuran bingkai utama 390 × 844 px karena produk dipakai di ponsel di lapangan. Gambar berikut menunjukkan layar-layar utama. Gambar di laporan dirender ulang dari desain yang sama, sehingga huruf tampil dengan font cadangan. Tampilan asli ada pada prototipe Figma.</P>

        <H4>4.3.1 Beranda dan Form data lahan</H4>
        <Figure file="gambar 4.2.jpg" caption="Gambar 4.2 Mockup Beranda dan Form data lahan (terisi dengan kasus C)" tall />
        <Table
          head={["Layar", "Penjelasan"]}
          fs="0.82rem"
          caption="Penjelasan layar Beranda dan Form"
          rows={[
            ["Beranda", "Ilustrasi lereng berteras dengan hujan dan tunas, judul yang menyatakan hasil (“dapat tiga langkah yang cocok”), tiga jaminan singkat (tanpa mengetik, tanpa login, aturan dari pedoman), dan satu tombol utama. Tombol sekunder mengarah ke Cara mengisi dan Pustaka tindakan."],
            ["Form", "Enam isian bernomor. Tombol pilihan minimal 48 px dengan tanda centang pada pilihan terpilih, sehingga status tidak hanya diwakili warna. Pada Kemiringan, tiap tombol punya ikon lereng. Teks bantu berubah mengikuti pilihan, misalnya “Sewa: sebagian saran perlu izin pemilik”."],
          ]}
        />

        <H4>4.3.2 Penanganan isian kosong dan Kartu Prioritas</H4>
        <Figure file="gambar 4.3.jpg" caption="Gambar 4.3 Mockup Form dengan isian belum lengkap dan Kartu saran tingkat Prioritas" tall />
        <P>Tombol <strong>Buat kartu</strong> tidak pernah dinonaktifkan diam-diam. Jika ditekan saat isian belum lengkap, layar bergulir ke isian pertama yang kosong, judul isian berubah merah bata, tombolnya bergaris putus-putus, dan pesan inline menjelaskan apa yang kurang (misalnya “Pilih kemiringan lahan”). Tidak ada popup yang memotong.</P>
        <P>Kartu Prioritas menampilkan kata, ikon, skor angka, bar sembilan segmen, dan garis ganda tebal. Dengan begitu tingkat tetap terbaca oleh pengguna yang tidak membedakan warna dan ketika dicetak hitam putih.</P>

        <H4>4.3.3 Varian kartu</H4>
        <Figure file="gambar 4.4.jpg" caption="Gambar 4.4 Varian Kartu Aman (kasus A) dan Kartu Perlu perhatian dengan dua langkah (kasus B)" tall />
        <P>Kartu Aman hanya berisi dua langkah rutin (T9 dan T2). Pada kasus B hanya dua langkah yang cocok, sehingga kartu menulis “Hanya ada 2 langkah yang cocok untuk lahan ini” dan tidak mengisi sembarangan. Karena lahan disewa, saran yang memerlukan izin (parit pembuang genangan) muncul di catatan “Bicarakan dengan pemilik lahan”, dan karena rawan longsor dijawab “tidak tahu”, kartu menambahkan permintaan cek ke penyuluh.</P>

        <H4>4.3.4 Pustaka tindakan dan Detail tindakan</H4>
        <Figure file="gambar 4.5.jpg" caption="Gambar 4.5 Mockup Pustaka tindakan dan Detail tindakan (T4 Rorak)" tall />
        <P>Pustaka memuat sembilan tindakan dengan filter kategori. Halaman detail menjawab empat pertanyaan petani: kapan tindakan ini muncul di kartu, berapa biayanya, perlukah izin pemilik, dan bagaimana mengerjakannya. Kolom “Cara mengerjakan” dan “Sumber” masih berupa placeholder yang diisi dari pedoman.</P>

        <H4>4.3.5 Pratinjau WhatsApp dan tampilan cetak</H4>
        <Figure file="gambar 4.6.jpg" caption="Gambar 4.6 Lembar pratinjau WhatsApp dan tampilan cetak A4 hitam putih" tall />
        <P>Sebelum WhatsApp dibuka, penyuluh melihat ringkasan pesan untuk diperiksa dan dapat membatalkan. Tampilan cetak memuat kartu pada satu halaman A4 tanpa tombol, dengan huruf isi minimal 12 pt, dan tingkat dibedakan oleh kata, ikon, serta pola garis, bukan oleh warna.</P>

        <Callout tone="info">
          <strong>Tautan prototipe</strong><br />
          🎨 Figma: <A href={FIGMA}>buka prototipe Figma</A><br />
          🌐 Demo web (dapat diisi dan dihitung langsung): <A href={DEMO}>buka demo Vercel</A>
        </Callout>

        <H3>4.4 Design system</H3>
        <P>Design system menjaga konsistensi dan mempercepat perancangan. Konsepnya <strong>“Tanah, Daun, Hujan”</strong>: hangat, membumi, tidak seperti aplikasi korporat, dan bernuansa kertas catatan penyuluh.</P>
        <Figure file="gambar 4.7.jpg" caption="Gambar 4.7 Design system TANAHKU: warna, tingkat kondisi, tipografi, ikon, tombol, dan tombol pilihan" tall />

        <H4>4.4.1 Warna</H4>
        <P>Warna dibagi menjadi <strong>primer</strong> (identitas dan aksi utama), <strong>sekunder</strong> (penegas fungsi tertentu), dan <strong>netral</strong> (latar dan teks).</P>
        <div className="overflow-x-auto lg-surface rounded-2xl">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
            <thead>
              <tr style={{ background: "rgba(45,125,210,0.08)" }}>
                {["Warna", "Kode", "Peran", "Dipakai pada"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "var(--text-primary)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PALETTE.map(([name, hex, role, use]) => (
                <tr key={name} style={{ borderTop: rowBorder }}>
                  <td style={{ padding: "10px 12px", color: "var(--text-primary)", fontWeight: 600, whiteSpace: "nowrap" }}>
                    <span style={{ display: "inline-block", width: 14, height: 14, borderRadius: 4, background: hex, border: "1px solid rgba(0,0,0,0.15)", marginRight: 8, verticalAlign: "-2px" }} />
                    {name}
                  </td>
                  <td style={{ padding: "10px 12px", color: "var(--text-secondary)", fontFamily: "monospace" }}>{hex}</td>
                  <td style={{ padding: "10px 12px", color: "var(--text-secondary)" }}>{role}</td>
                  <td style={{ padding: "10px 12px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={cap}>Palet warna TANAHKU</p>

        <P>Tingkat kondisi memakai tiga pasang warna latar dan teks, <strong>selalu disertai kata, ikon, dan pola garis</strong>:</P>
        <div className="grid gap-4 md:grid-cols-3" style={{ marginBottom: 8 }}>
          {LEVELS.map(([name, bg, fg, note]) => (
            <div key={name} className="p-5 rounded-2xl" style={{ background: bg, border: `1px solid ${fg}33` }}>
              <p style={{ fontWeight: 700, fontSize: "0.95rem", color: fg, marginBottom: 6 }}>{name}</p>
              <p style={{ fontSize: "0.78rem", color: fg, lineHeight: 1.6, opacity: 0.9 }}>Latar <code>{bg}</code> · Teks <code>{fg}</code></p>
              <p style={{ fontSize: "0.78rem", color: fg, lineHeight: 1.6, marginTop: 6 }}>{note}</p>
            </div>
          ))}
        </div>
        <p style={cap}>Tingkat kondisi dan pembeda non-warna</p>

        <Table
          head={["Pasangan", "Rasio", "Hasil"]}
          caption="Tabel 4.2 Kontras warna (dihitung dengan rumus WCAG 2.1; batas minimal teks 4,5:1)"
          rows={[
            ["Teks utama (Tinta) pada Krem Padi", "13,63 : 1", "Lolos"],
            ["Teks bantu (Cokelat Tanah) pada Krem Padi", "7,66 : 1", "Lolos"],
            ["Putih pada Hijau Daun (tombol primer)", "6,40 : 1", "Lolos"],
            ["Hijau Hutan pada Krem Padi (tombol sekunder)", "8,42 : 1", "Lolos"],
            ["Hijau Hutan pada latar Aman", "7,83 : 1", "Lolos"],
            ["Cokelat tua pada latar Perlu perhatian", "7,33 : 1", "Lolos"],
            ["Merah tua pada latar Prioritas", "6,94 : 1", "Lolos"],
            ["Bata (galat) pada Krem Padi", "6,21 : 1", "Lolos"],
            ["Tinta pada Kuning Jerami (nomor isian)", "7,21 : 1", "Lolos"],
            ["Biru Hujan pada Krem Padi (cincin fokus)", "4,87 : 1", "Lolos"],
          ]}
        />

        <H4>4.4.2 Tipografi</H4>
        <Table
          head={["Gaya", "Spesifikasi", "Pemakaian"]}
          caption="Skala tipografi"
          rows={[
            ["Judul", "Bricolage Grotesque ExtraBold, 31 / 25 / 23 px", "Judul layar, nama tingkat, angka skor."],
            ["Judul seksi", "Atkinson Hyperlegible Bold, 18 px", "Nama langkah, label isian."],
            ["Isi", "Atkinson Hyperlegible Regular, 16 px, tinggi baris 1,45", "Deskripsi tindakan, kalimat penjelas."],
            ["Teks bantu", "Atkinson Hyperlegible, 14 px (minimum)", "Footer, keterangan kecil."],
            ["Cetak", "Isi minimal 12 pt", "Tampilan A4."],
          ]}
        />
        <P>Atkinson Hyperlegible dipilih karena bentuk hurufnya dirancang agar tiap karakter mudah dibedakan oleh pembaca dengan penglihatan terbatas (Braille Institute, n.d.). Pilihan ini menjawab masukan narasumber bahwa petani lanjut usia kesulitan membaca huruf kecil.</P>

        <H4>4.4.3 Ikon</H4>
        <P>Ikon bergaya garis dengan ketebalan 2 px dan sudut membulat. Ikon tidak pernah berdiri sendiri; selalu disertai teks. Ikon kategori masalah: segitiga gunung untuk <strong>Longsor</strong>, garis bergelombang untuk <strong>Erosi</strong>, tetes untuk <strong>Air</strong>, dan lingkaran bercentang untuk <strong>Rutin</strong>.</P>

        <H4>4.4.4 Tombol</H4>
        <Table
          head={["Jenis", "Tampilan", "Aturan pemakaian"]}
          caption="Jenis tombol"
          rows={[
            ["Primer", "Hijau Daun solid, teks putih, tinggi 56 px", "Satu per layar: Mulai isi data lahan, Buat kartu, Bagikan ke WhatsApp."],
            ["Sekunder", "Garis Hijau Daun, latar transparan, tinggi 52 px", "Aksi pendamping: Ulangi, Cetak / simpan PDF, Pustaka tindakan."],
            ["Teks", "Tanpa garis, teks cokelat, tinggi 48 px", "Aksi ringan: Kartu baru, Cara mengisi, Batal."],
            ["Tombol pilihan (chip)", "Biasa, terpilih (hijau dengan centang), belum diisi (garis putus bata), fokus (cincin biru), tinggi minimal 48 px", "Pilihan pada form dan filter. Jarak antar tombol 8 px."],
          ]}
        />
        <P>Ukuran target sentuh 48 px dipilih melampaui acuan minimal 44 × 44 px pada WCAG 2.1 kriteria 2.5.5 (W3C, 2018), karena pengguna sering bekerja di luar ruangan dan dengan satu tangan.</P>

        <H3>4.5 Logika di balik kartu</H3>
        <P>Agar saran dapat diperiksa dan dipertanggungjawabkan, kartu dihasilkan oleh aturan, bukan oleh AI. Skor dijumlah dari tiga isian dengan nilai maksimal 9.</P>
        <Table
          head={["Isian", "Skor"]}
          fs="0.82rem"
          caption="Pembobotan skor"
          rows={[
            ["Kemiringan (1 sampai 5)", "Datar 0, Landai 1, Agak curam 2, Curam 3, Sangat curam 4"],
            ["Rawan longsor", "Ya 3, Tidak tahu 1, Tidak 0"],
            ["Kondisi air", "Deras 2, Kurang 1, Tergenang 1, Cukup 0"],
            ["Tingkat", "Skor 0 sampai 1 Aman, 2 sampai 4 Perlu perhatian, 5 sampai 9 Prioritas"],
          ]}
        />
        <P>Pemilihan tiga tindakan mengikuti enam langkah:</P>
        <OL items={[
          "Hitung skor dan tingkat; bila Aman, tampilkan T9 dan T2.",
          "Kumpulkan tindakan yang pemicunya cocok.",
          "Pisahkan kelompok utama (biaya 1 atau 2 dan boleh dilakukan; untuk lahan sewa, buang yang butuh izin) dari kelompok catatan (biaya 3, atau butuh izin pada lahan sewa).",
          "Ambil satu termurah per kategori longsor, erosi, dan air agar saran tidak menumpuk pada satu jenis, lalu isi dengan yang termurah berikutnya bila kurang dari tiga.",
          "Urutkan dari termurah; untuk biaya sama, longsor lebih dulu.",
          "Tampilkan kelompok catatan sebagai “Jangka panjang” untuk lahan milik atau “Bicarakan dengan pemilik” untuk lahan sewa.",
        ]} />
        <P>Tabel tindakan lengkap ada di Lampiran B.</P>

        <Table
          head={["Kasus", "Input (kemiringan, longsor, air, status)", "Skor", "Tingkat", "Tindakan", "Catatan"]}
          caption="Tabel 4.3 Lima kasus uji aturan (hasil dihitung dan cocok dengan dokumen rancangan)"
          rows={[
            ["A", "Datar, tidak, cukup, milik", "0", "Aman", "T9, T2", "Tidak ada"],
            ["B", "Landai, tidak tahu, tergenang, sewa", "3", "Perlu perhatian", "T1, T2", "Bicarakan pemilik: T8"],
            ["C", "Curam, ya, deras, sewa", "8", "Prioritas", "T3, T1, T4", "Bicarakan pemilik: T5, T7"],
            ["D", "Sangat curam, ya, deras, milik", "9", "Prioritas", "T3, T1, T4", "Jangka panjang: T7"],
            ["E", "Agak curam, tidak, cukup, milik", "2", "Perlu perhatian", "T1, T2, T6", "Tidak ada"],
          ]}
        />

        <Callout>
          <strong>Yang masih harus dilengkapi pada aturan:</strong> nama dan isi <strong>pedoman pemerintah</strong> yang menjadi sumber (kolom pemicu dan biaya T1 sampai T9 saat ini masih contoh), definisi “model lahan” dan lokasi kedua, serta tindakan untuk kondisi air “kurang”. Sumber yang relevan untuk wilayah ini dibahas pada bagian Future Impact.
        </Callout>

        <H3>4.6 Sitemap</H3>
        <P>Sitemap menunjukkan hierarki halaman. Nama produk berada di puncak, lalu turunannya adalah halaman dan fitur. Garis putus-putus menandai lembar (bottom sheet) yang muncul di atas halaman, bukan halaman penuh.</P>
        <Figure file="gambar 4.8.jpg" caption="Gambar 4.8 Sitemap TANAHKU" />
        <P>Struktur sengaja datar. Dari Beranda, pengguna mencapai fungsi utama dalam satu sentuhan, dan Kartu saran menjadi pusat dari semua aksi lanjutan (bagikan, cetak, pelajari tindakan). Detail Tindakan dapat dicapai dari dua pintu: dari kartu dan dari Pustaka.</P>

        <H3>4.7 User flow</H3>
        <P>User flow digambar hanya dengan komponen diagram yang baku, yaitu <strong>Start dan End</strong> (bentuk kapsul gelap), <strong>Page</strong> (kotak hijau), <strong>Decision</strong> (belah ketupat kuning), dan <strong>Interaction</strong> (jajar genjang). Panah putus-putus bertanda <em>look back</em> menunjukkan kembali ke halaman sebelumnya, dan wajib muncul bila berasal dari sebuah decision.</P>
        <Figure file="gambar 4.9.jpg" caption="Gambar 4.9 User flow utama: dari Beranda sampai kartu dibagikan atau dicetak" tall />
        <Table
          head={["Titik keputusan", "Penjelasan"]}
          fs="0.82rem"
          caption="Titik keputusan pada user flow utama"
          rows={[
            ["Enam isian sudah terisi?", "Jika belum, layar bergulir ke isian kosong dan menampilkan pesan inline, lalu kembali ke Form (look back). Jika sudah, mesin aturan berjalan."],
            ["Tingkat Aman?", "Jika ya, kartu hanya berisi langkah rutin. Jika tidak, kartu berisi sampai tiga langkah beserta catatan."],
            ["Pilihan pengguna?", "Dari kartu, pengguna dapat membagikan ke WhatsApp, mencetak, melihat cara mengerjakan, atau mengubah data. Kembali dari Detail Tindakan atau pembatalan WhatsApp mengarah ke titik ini."],
            ["Buka WhatsApp?", "Ya membuka WhatsApp dengan teks siap kirim. Batal kembali ke kartu."],
          ]}
        />
        <Figure file="gambar 4.10.jpg" caption="Gambar 4.10 User flow Pustaka tindakan" />

        <H3>4.8 Interaksi dan animasi prototipe</H3>
        <P>Prototipe tidak hanya menampilkan layar, tetapi juga gerak yang membantu pengguna memahami perubahan. Semua animasi mati bila perangkat meminta gerak dikurangi.</P>
        <Table
          head={["Momen", "Gerak"]}
          fs="0.82rem"
          caption="Daftar interaksi dan animasi"
          rows={[
            ["Memilih tombol", "Tombol membal kecil, centang melebar (sekitar 0,2 detik)."],
            ["Isian kosong", "Isian bergetar satu kali lalu layar bergulir ke sana."],
            ["Pindah layar", "Geser dari samping, atau naik dari bawah untuk lembar WhatsApp."],
            ["Kartu muncul", "Tingkat “distempel” masuk, sembilan segmen skor terisi berurutan, lalu langkah muncul satu per satu."],
            ["Beranda", "Hujan turun dan tunas bergoyang pelan (hanya pada demo web)."],
          ]}
        />

        <H3>4.9 Iterasi pada tahap Ideate dan Prototype</H3>
        <P>Iterasi pada tahap ini bersifat opsional dan bergantung pada situasi pengujian. Perubahan visual yang berasal dari masukan pengguna dicatat lengkap pada <strong>Bab 5 bagian 5.3</strong>.</P>

        <H3>4.10 Link prototype</H3>
        <P>Untuk menjalankan prototipe Figma, buka berkas, pilih bingkai <strong>01 Beranda</strong>, lalu tekan Present.</P>
        <P>
          🎨 <strong>Figma (prototipe dan design system):</strong> <A href={FIGMA}>{FIGMA}</A><br />
          🌐 <strong>Demo web (Vercel):</strong> <A href={DEMO}>{DEMO}</A>
        </P>

        {/* ══════════ BAB 5 ══════════ */}
        <H2 id="bab5">Bab 5 — Testing</H2>
        <P>Bab ini menguji apakah rancangan benar-benar dapat dipahami dan dipakai oleh calon pengguna, lalu mencatat perubahan visual yang dilakukan karena masukan mereka. Pengujian dilakukan dalam dua putaran. <strong>Putaran 1</strong> sudah dilaksanakan bersama tiga petani narasumber. <strong>Putaran 2</strong> direncanakan bersama penyuluh dan pendamping tani menggunakan prototipe web; hasilnya belum ada saat laporan ini ditulis sehingga disajikan sebagai rencana dan lembar kosong, bukan sebagai data.</P>

        <H3>5.1 Tujuan dan metrik pengujian</H3>
        <P>Usability testing menilai seberapa mudah produk dipakai. Standar ISO 9241-11 mendefinisikan usability sebagai sejauh mana pengguna tertentu dapat mencapai tujuan dengan <strong>efektif, efisien, dan memuaskan</strong> dalam konteks pemakaian tertentu (International Organization for Standardization, 2018). Tiga aspek itu diturunkan menjadi metrik yang sesuai dengan tujuan produk.</P>
        <Table
          head={["Tujuan", "Metrik", "Cara mengukur"]}
          caption="Tabel 5.1 Tujuan pengujian dan metrik"
          rows={[
            ["Kartu dapat dipahami (putaran 1)", "Pemahaman tingkat warna, kejelasan langkah, relevansi saran", "Petani melihat kartu, diminta menjelaskan dengan kata sendiri, lalu dicatat jawabannya."],
            ["Isian form dapat diselesaikan (putaran 2)", "Tingkat keberhasilan tugas (berhasil, dibantu, gagal)", "Pengamat mencatat tiap tugas pada lembar uji."],
            ["Pembuatan kartu cepat (putaran 2)", "Waktu penyelesaian tugas", "Pencatat waktu dari tombol Mulai sampai kartu muncul."],
            ["Antarmuka tidak membingungkan (putaran 2)", "Jumlah salah sentuh dan titik ragu", "Pengamat menghitung sentuhan yang salah dan jeda lebih dari 5 detik."],
            ["Pengguna puas dan mau memakai (putaran 2)", "Skor System Usability Scale (SUS) dan komentar bebas", "Kuesioner sepuluh pernyataan (Brooke, 1996), skor 0 sampai 100."],
          ]}
        />
        <P>Skor SUS di atas sekitar 68 umumnya dianggap di atas rata-rata (Brooke, 1996; Nielsen, 2012). Angka ini dipakai sebagai acuan awal, bukan sebagai target mutlak, karena jumlah penguji kecil. Nielsen (2012) menyarankan pengujian kecil yang diulang beberapa kali, dengan lima pengguna sudah menemukan sebagian besar masalah usability, sehingga rencana putaran 2 memakai 3 sampai 5 penguji.</P>

        <H3>5.2 Putaran 1: uji kartu ke petani</H3>
        <H4>5.2.1 Peserta dan cara pelaksanaan</H4>
        <P>Putaran 1 dilakukan pada tahap akhir wawancara lapangan, ketika kartu saran ditunjukkan kepada tiga narasumber yang sama dengan Bab 3 (Pak Nyoto, Pak Slamet, dan Ibu Wiwik). Kartu yang diperlihatkan memakai data lahan contoh, bukan data lahan mereka. Karena kondisi di kebun, yang diuji adalah <strong>pemahaman terhadap kartu</strong>, bukan pengisian form pada ponsel. Pengujian bentuk ini lebih tepat disebut uji konsep (<em>concept test</em>) berbasis wawancara. Uji tugas langsung pada prototipe dilakukan pada putaran 2.</P>

        <H4>5.2.2 Hasil per narasumber</H4>
        <Table
          head={["Aspek", "Pak Nyoto", "Pak Slamet", "Ibu Wiwik"]}
          caption="Tabel 5.2 Hasil uji kartu Putaran 1"
          rows={[
            ["Tingkat warna dipahami", "Ya", "Ya", "Ya"],
            ["Langkah singkat dan masuk akal", "Ya", "Ya", "Sebagian: banyak saran untuk lereng dan longsor, padahal lahannya landai dengan masalah genangan."],
            ["Saran relevan dengan lahan sendiri", "Ya", "Ya", "Kurang: butuh saran untuk genangan dan yang bisa dikerjakan penyewa tanpa membongkar tanah."],
            ["Ukuran huruf", "Minta huruf lebih besar. Istilah “sekat” dan “mulsa” lebih akrab daripada istilah teknis.", "Tidak ada keluhan.", "Tidak ada keluhan."],
            ["Biaya", "Tidak dibahas.", "Ingin perkiraan biaya murah, sedang, atau mahal agar bisa menimbang.", "Tidak dibahas."],
            ["Bentuk yang diinginkan", "Kertas dan WhatsApp", "Kertas dan WhatsApp", "Kertas dan WhatsApp"],
          ]}
        />
        <P>Ringkasnya, <strong>warna tingkat dipahami oleh 3 dari 3</strong> narasumber, <strong>langkah dinilai singkat dan masuk akal oleh 2 dari 3</strong>, dan <strong>saran dinilai relevan oleh 2 dari 3</strong>. Jumlah ini sangat kecil sehingga hanya menunjukkan arah, bukan angka yang dapat digeneralisasi.</P>

        <H4>5.2.3 Temuan usability dan tingkat keparahan</H4>
        <P>Setiap temuan diberi usulan tingkat keparahan dengan skala Nielsen (2012): 0 bukan masalah, 1 kosmetik, 2 kecil, 3 besar, 4 bencana (harus diperbaiki). Nilai berikut adalah usulan penulis dan perlu disepakati tim.</P>
        <Table
          head={["No.", "Temuan", "Bukti", "Tingkat", "Status"]}
          caption="Tabel 5.3 Temuan usability Putaran 1"
          boldFirst={false}
          rows={[
            ["1", "Huruf pada kartu terlalu kecil untuk pembaca lanjut usia.", "Pak Nyoto meminta huruf lebih besar.", "3", "Diperbaiki di Versi 2"],
            ["2", "Biaya hanya ditulis “Rp” tanpa kata, sehingga sulit dibandingkan.", "Pak Slamet meminta kategori murah, sedang, mahal.", "2", "Diperbaiki di Versi 2"],
            ["3", "Tingkat kondisi hanya dibedakan lewat warna dan kata kecil.", "Warna dipahami semua orang, tetapi kata kecil di atas latar gelap sulit dibaca di luar ruangan.", "2", "Diperbaiki di Versi 2"],
            ["4", "Saran tidak mencakup genangan air dan tindakan tanpa bongkar tanah untuk penyewa.", "Ibu Wiwik: saran kebanyakan tentang lereng.", "3", "Rencana Iterasi 2"],
            ["5", "Istilah teknis (rorak, mulsa) belum diterjemahkan ke sebutan setempat.", "Pak Nyoto lebih akrab dengan “sekat” dan “mulsa”.", "2", "Rencana Iterasi 2"],
          ]}
        />

        <H3>5.3 Iterasi desain berdasarkan masukan pengguna</H3>
        <P>Masukan pada putaran 1 dipakai untuk memperbaiki tampilan kartu dari <strong>Versi 1</strong> ke <strong>Versi 2</strong> (prototipe Figma yang sekarang). Gambar 5.1 menunjukkan perbandingannya. Angka merah menandai tiga area yang berubah.</P>
        <Figure file="gambar 5.1.jpg" caption="Gambar 5.1 Perbandingan kartu saran sebelum (Versi 1) dan sesudah (Versi 2) iterasi" tall />
        <Table
          head={["No.", "Elemen", "Versi 1", "Versi 2", "Dasar masukan"]}
          caption="Tabel 5.4 Perubahan visual dan dasar masukannya"
          boldFirst={false}
          rows={[
            ["1", "Tema dan judul", "Latar gelap, judul kecil (sekitar 11 px pada bingkai 340 px).", "Latar krem hangat, judul besar menyebut lokasi, jenis lahan, dan status sewa.", "Temuan 1 dan 3: kartu dibaca di luar ruangan dan oleh pembaca lanjut usia."],
            ["2", "Blok tingkat", "Satu baris tipis merah gelap, tulisan kecil “Tingkat: Prioritas”.", "Blok besar berisi ikon, kata tingkat, skor besar, bar sembilan segmen, kalimat penjelas, dan garis ganda.", "Temuan 3: tingkat harus terbaca cepat dan tidak mengandalkan warna saja."],
            ["3", "Daftar langkah", "Huruf sekitar 9 sampai 10 px, biaya ditulis “Rp”.", "Huruf isi 16 sampai 18 px, lencana kategori, biaya “Rp · murah” dan “Rp Rp · sedang”, tautan “Cara mengerjakan”.", "Temuan 1 dan 2: huruf lebih besar dan biaya berupa kata."],
            ["-", "Catatan pemilik lahan dan footer", "Kotak cokelat gelap, footer 7,5 px.", "Kotak kuning berbingkai putus-putus dengan butir, footer 14 px dan tanggal pembuatan.", "Temuan 1: keterbacaan."],
          ]}
        />
        <P>Perubahan tersebut sejalan dengan prinsip desain di Bab 4: kontras teks diuji dengan rumus WCAG 2.1 (Tabel 4.2), huruf isi 16 px, dan target sentuh 48 px.</P>

        <H4>Perubahan yang belum dikerjakan (Iterasi 2)</H4>
        <P>Dua temuan belum dapat diselesaikan hanya dengan perubahan visual karena menyangkut isi aturan, sehingga dijadwalkan pada iterasi berikutnya setelah pedoman sumber ditetapkan:</P>
        <UL items={[
          <><strong>Saran untuk genangan dan penyewa (temuan 4).</strong> Menambahkan tindakan bagi kondisi air tergenang dan “kurang”, serta tindakan yang tidak membongkar tanah untuk lahan sewa, agar kartu relevan bagi lahan landai seperti milik Ibu Wiwik.</>,
          <><strong>Istilah setempat (temuan 5).</strong> Mencantumkan sebutan setempat di samping istilah teknis, misalnya “rorak (lubang resapan)” dan “sekat”, setelah dikonfirmasi ke penyuluh.</>,
        ]} />

        <H3>5.4 Rencana Putaran 2: uji prototipe ke penyuluh</H3>
        <P>Putaran 2 menguji produk yang sebenarnya dipakai, yaitu pengisian form dan pembuatan kartu oleh penyuluh atau pendamping tani, pada prototipe web (<A href={DEMO}>{DEMO}</A>). <em>Putaran ini belum dilaksanakan saat laporan ditulis.</em></P>
        <Table
          head={["Aspek", "Rancangan"]}
          fs="0.82rem"
          caption="Tabel 5.5 Rancangan Putaran 2"
          rows={[
            ["Peserta", "3 sampai 5 penyuluh atau pendamping tani di wilayah Batu. Rekrutmen belum dilakukan."],
            ["Perangkat", "Ponsel peserta sendiri atau ponsel pinjaman dengan peramban."],
            ["Lokasi", "Kantor atau lokasi lapangan, dengan sinyal seadanya."],
            ["Peran tim", "Fasilitator membacakan skenario, satu pengamat mencatat, satu pencatat waktu. Fasilitator tidak membantu kecuali peserta diam lebih dari satu menit."],
            ["Urutan", "Penjelasan singkat dan persetujuan, tugas 1 sampai 4, kuesioner SUS, wawancara penutup."],
            ["Data yang dicatat", "Hasil tugas, waktu, salah sentuh, titik ragu, kutipan peserta, skor SUS."],
          ]}
        />
        <Table
          head={["No.", "Skenario", "Tanda berhasil"]}
          caption="Tabel 5.6 Tugas pengujian"
          boldFirst={false}
          rows={[
            ["1", "“Seorang petani punya lahan curam, sering longsor, dan menyewa. Buatkan kartu saran untuknya.”", "Keenam isian terisi dan kartu tampil tanpa bantuan."],
            ["2", "“Sebutkan tingkat lahan itu dan langkah paling murah.”", "Peserta menyebut tingkat dan langkah pertama dengan benar."],
            ["3", "“Kirim kartu itu ke grup WhatsApp kelompok tani.”", "Peserta membuka pratinjau lalu menekan tombol WhatsApp, atau membatalkan dengan sengaja."],
            ["4", "“Cari cara mengerjakan rorak di Pustaka tindakan.”", "Peserta membuka halaman detail Rorak."],
          ]}
        />
        <Table
          head={["Metrik", "Peserta 1", "Peserta 2", "Peserta 3", "Rata-rata"]}
          caption="Tabel 5.7 Hasil Putaran 2 (diisi setelah pengujian)"
          rows={[
            ["Tugas 1: hasil dan waktu", "—", "—", "—", "—"],
            ["Tugas 2: hasil dan waktu", "—", "—", "—", "—"],
            ["Tugas 3: hasil dan waktu", "—", "—", "—", "—"],
            ["Tugas 4: hasil dan waktu", "—", "—", "—", "—"],
            ["Salah sentuh", "—", "—", "—", "—"],
            ["Skor SUS", "—", "—", "—", "—"],
          ]}
        />
        <P>Lembar pengamatan dan kuesioner SUS ada di Lampiran D. Hasil putaran 2 akan menjadi dasar Iterasi 2 beserta perbaikan pada Tabel 5.3.</P>

        {/* ══════════ PENUTUP ══════════ */}
        <H2 id="penutup">Penutup — Future Impact</H2>
        <P>Bagian ini membahas dampak yang dapat muncul bila TANAHKU dikembangkan dan dipakai, serta hal-hal yang masih harus dikerjakan agar dampak itu dapat dipertanggungjawabkan. Pernyataan di sini adalah harapan dan rencana, bukan hasil yang sudah dibuktikan.</P>

        <H3>Dampak terhadap fungsi produk</H3>
        <Table
          head={["Fungsi produk", "Dampak yang diharapkan"]}
          fs="0.82rem"
          caption="Dampak yang diharapkan tiap fungsi"
          rows={[
            ["Kartu saran satu halaman", "Penyuluh dapat memberi saran yang konsisten dan berurutan dari termurah, sehingga petani mendapat langkah yang konkret dan bukan penjelasan umum."],
            ["Pertimbangan biaya dan status sewa", "Penyewa lahan tidak lagi mendapat saran yang mustahil dikerjakan, dan pembicaraan dengan pemilik lahan menjadi lebih terarah."],
            ["Cetak dan WhatsApp", "Saran dapat sampai ke petani yang membutuhkan kertas maupun ke grup kelompok tani yang aktif di WhatsApp, tanpa pelatihan memakai aplikasi baru."],
            ["Pustaka tindakan", "Petani dan penyuluh punya rujukan singkat tentang cara mengerjakan tiap tindakan, sehingga pengetahuan konservasi lebih mudah diteruskan."],
          ]}
        />

        <H3>Pengembangan yang direncanakan</H3>
        <OL items={[
          <><strong>Mengisi isi tindakan dari pedoman resmi.</strong> Kolom pemicu, biaya, dan cara mengerjakan T1 sampai T9 saat ini masih contoh. Sumber yang relevan antara lain Permentan Nomor 47/Permentan/OT.140/10/2006 (Kementerian Pertanian, 2006) dan rekomendasi teras bangku, searah kontur, guludan, serta mulsa pada kajian Bumiaji (Arum et al., 2017). Dua sumber lain yang ditemukan, yaitu petunjuk teknis pengendalian longsor Kementerian Pertanian dan kajian ITN tentang Tulungrejo, <strong>belum dibaca penuh oleh tim</strong> sehingga perlu dikaji sebelum dipakai.</>,
          <><strong>Memvalidasi aturan dengan penyuluh.</strong> Skor, ambang tingkat, dan pilihan tindakan perlu diperiksa penyuluh atau ahli konservasi tanah sebelum dipakai di lapangan.</>,
          <><strong>Melengkapi kondisi air dan lahan.</strong> Menambah tindakan untuk air “kurang” dan tergenang, serta menyempurnakan definisi model lahan dan lokasi.</>,
          <><strong>Menyelesaikan Iterasi 2.</strong> Menguji prototipe ke penyuluh (Bab 5.4) dan memperbaiki temuan yang tersisa.</>,
          <><strong>Memakai bahasa setempat.</strong> Menyesuaikan istilah dengan sebutan petani di tiap desa.</>,
        ]} />

        <H3>Dampak yang lebih luas dan batasannya</H3>
        <P>Jika terbukti berguna, alat sejenis dapat mendukung upaya daerah menangani lahan hulu. Pemberitaan menunjukkan pemerintah kota sedang meninjau penerapan terasering di lahan pertanian hulu (Pratama, 2026), dan kartu semacam ini dapat menjadi cara ringan untuk menyampaikan saran ke tingkat kebun. Namun TANAHKU memberi <strong>saran umum</strong> berdasarkan enam isian dan tidak menggantikan survei lapangan oleh ahli. Kartu tidak menghitung rancangan teknis seperti dimensi teras, dan keputusan pada lahan yang berisiko tinggi tetap perlu pendampingan penyuluh.</P>

        {/* ══════════ DAFTAR PUSTAKA ══════════ */}
        <H2 id="pustaka">Daftar Pustaka</H2>
        <ul style={{ paddingLeft: 0, listStyle: "none", marginBottom: 16 }}>
          {[
            "Arum et al. (2017). Kajian erosi dan konservasi lahan di Kecamatan Bumiaji, Kota Batu.",
            "Braille Institute. (n.d.). Atkinson Hyperlegible font. https://www.brailleinstitute.org/freefont/",
            "Brooke, J. (1996). SUS: A “quick and dirty” usability scale. Dalam P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), Usability evaluation in industry (hlm. 189–194). Taylor & Francis.",
            "Dam, R. F., & Siang, T. Y. (2021). What is design thinking and why is it so popular? Interaction Design Foundation. https://www.interaction-design.org/literature/article/what-is-design-thinking-and-why-is-it-so-popular",
            "detikInet. (2016). Ulasan aplikasi pertanian untuk petani digital.",
            "detikJatim. (2025). Kasus bencana di Kota Batu naik tajam, longsor paling banyak. https://www.detik.com/jatim/berita/d-8207338/kasus-bencana-di-kota-batu-naik-tajam-longsor-paling-banyak",
            "International Organization for Standardization. (2018). Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts (ISO 9241-11:2018). ISO.",
            "Kementerian Pertanian Republik Indonesia. (2006). Peraturan Menteri Pertanian Nomor 47/Permentan/OT.140/10/2006 tentang pedoman umum budidaya pertanian pada lahan pegunungan.",
            "Lanang. (2026). Survei petani sayur di hulu Bumiaji.",
            "Nielsen, J. (2012). How many test users in a usability study? Nielsen Norman Group. https://www.nngroup.com/articles/how-many-test-users/",
            "Plattner, H. (2010). An introduction to design thinking: Process guide. Hasso Plattner Institute of Design at Stanford.",
            "Pratama. (2026). Pernyataan Wali Kota Batu soal terasering.",
            "W3C. (2018). Web Content Accessibility Guidelines (WCAG) 2.1. https://www.w3.org/TR/WCAG21/",
          ].map((t, i) => (
            <li key={i} style={{ ...li, paddingLeft: 24, textIndent: -24, fontSize: "0.85rem", wordBreak: "break-word" }}>{t}</li>
          ))}
        </ul>
        <p style={cap}>Kutipan ditulis dengan gaya APA 7.</p>

        {/* ══════════ LAMPIRAN ══════════ */}
        <H2 id="lampiran">Lampiran</H2>

        <H3>Lampiran A. Pedoman wawancara</H3>
        <P>Wawancara semi-terstruktur dengan petani. Pertanyaan berikut dipakai sebagai kerangka, dan pertanyaan lanjutan menyesuaikan jawaban.</P>
        <OL items={[
          "Ceritakan kondisi lahan Bapak atau Ibu: letak, kemiringan, apa yang ditanam, dan status lahan (milik atau sewa).",
          "Masalah apa yang paling sering terjadi pada lahan, terutama saat musim hujan?",
          "Apa yang sudah dilakukan untuk mengatasinya, dan apa hambatannya?",
          "Bagaimana biasanya Bapak atau Ibu mendapat saran atau informasi tentang lahan? Lewat siapa dan bentuknya apa (lisan, kertas, WhatsApp)?",
          "Tunjukkan kartu saran: apakah warnanya, urutan langkahnya, dan isinya dapat dipahami, serta bentuk apa yang paling berguna?",
        ]} />
        <P>Pertanyaan 1 sampai 4 digunakan untuk fase Empathize (Bab 3), pertanyaan 5 untuk Testing putaran 1 (Bab 5).</P>

        <H3>Lampiran B. Tabel aturan T1 sampai T9</H3>
        <P>Isian di bawah diambil dari kode mesin aturan pada prototipe. Pemicu dan biaya masih contoh yang akan diganti setelah pedoman sumber ditetapkan.</P>
        <Table
          head={["ID", "Tindakan", "Kategori", "Biaya", "Izin pemilik", "Pemicu (contoh)"]}
          caption="Tabel aturan T1–T9"
          rows={[
            ["T1", "Tanam searah kontur", "Erosi", "Rp (murah)", "Tidak", "Kemiringan landai atau lebih curam"],
            ["T2", "Tutup tanah dengan mulsa", "Erosi", "Rp (murah)", "Tidak", "Selalu muncul"],
            ["T3", "Tanam rumput penguat di tebing", "Longsor", "Rp (murah)", "Tidak", "Kemiringan agak curam atau lebih, dan rawan longsor bukan “tidak”"],
            ["T4", "Buat rorak (lubang resapan)", "Air", "Rp Rp (sedang)", "Tidak", "Kondisi air deras"],
            ["T5", "Buat saluran pembuangan air", "Air", "Rp Rp (sedang)", "Ya", "Kondisi air deras"],
            ["T6", "Buat guludan searah kontur", "Erosi", "Rp Rp (sedang)", "Tidak", "Kemiringan agak curam atau lebih"],
            ["T7", "Buat terasering", "Longsor", "Rp Rp Rp (mahal)", "Ya", "Kemiringan curam atau lebih, atau rawan longsor “ya”"],
            ["T8", "Buat parit kecil pembuang genangan", "Air", "Rp Rp (sedang)", "Ya", "Kondisi air tergenang"],
            ["T9", "Cek lahan tiap awal musim hujan", "Rutin", "Rp (murah)", "Tidak", "Khusus tingkat Aman"],
          ]}
        />

        <H3>Lampiran C. Hasil perhitungan lima kasus uji</H3>
        <P>Hasil di bawah dihitung langsung dengan fungsi aturan pada prototipe, sehingga dapat diperiksa ulang.</P>
        <Table
          head={["Kasus", "Input", "Skor", "Tingkat", "Tindakan utama", "Catatan"]}
          caption="Hasil perhitungan lima kasus uji"
          rows={[
            ["A", "Datar; longsor Tidak; air Cukup; milik", "0", "Aman", "T9, T2", "-"],
            ["B", "Landai; longsor Tidak tahu; air Tergenang; sewa", "3", "Perlu perhatian", "T1, T2", "T8 (bicarakan pemilik)"],
            ["C", "Curam; longsor Ya; air Deras; sewa", "8", "Prioritas", "T3, T1, T4", "T5, T7 (bicarakan pemilik)"],
            ["D", "Sangat curam; longsor Ya; air Deras; milik", "9", "Prioritas", "T3, T1, T4", "T7 (jangka panjang)"],
            ["E", "Agak curam; longsor Tidak; air Cukup; milik", "2", "Perlu perhatian", "T1, T2, T6", "-"],
          ]}
        />

        <H3>Lampiran D. Lembar uji Putaran 2</H3>
        <H4>D.1 Lembar pengamatan per tugas</H4>
        <Table
          head={["Tugas", "Hasil (B/D/G)", "Waktu (detik)", "Salah sentuh", "Catatan dan kutipan"]}
          caption="B = berhasil sendiri, D = berhasil dengan dibantu, G = gagal."
          rows={[1, 2, 3, 4].map(n => [`Tugas ${n}`, "", "", "", ""])}
        />

        <H4>D.2 Kuesioner System Usability Scale</H4>
        <P>Peserta menilai setiap pernyataan dengan skala 1 (sangat tidak setuju) sampai 5 (sangat setuju). Pernyataan dalam bahasa Indonesia berikut disusun dari SUS asli (Brooke, 1996).</P>
        <Table
          head={["No.", "Pernyataan", "Skor (1–5)"]}
          caption="Cara menghitung: untuk pernyataan bernomor ganjil, skor dikurangi 1; untuk bernomor genap, 5 dikurangi skor. Jumlahkan kesepuluh hasilnya lalu kalikan 2,5 sehingga diperoleh skor 0 sampai 100 (Brooke, 1996)."
          boldFirst={false}
          rows={[
            "Saya kira saya akan sering memakai alat ini.",
            "Saya menemukan alat ini terlalu rumit.",
            "Saya merasa alat ini mudah dipakai.",
            "Saya kira saya membutuhkan bantuan orang teknis untuk memakai alat ini.",
            "Saya menemukan berbagai fungsi pada alat ini terpadu dengan baik.",
            "Saya merasa ada terlalu banyak ketidakkonsistenan pada alat ini.",
            "Saya membayangkan kebanyakan orang akan cepat belajar memakai alat ini.",
            "Saya merasa alat ini sangat merepotkan dipakai.",
            "Saya merasa sangat percaya diri memakai alat ini.",
            "Saya perlu belajar banyak hal sebelum bisa memakai alat ini.",
          ].map((t, i) => [String(i + 1), t, ""])}
        />

        <H4>D.3 Pertanyaan wawancara penutup</H4>
        <UL items={[
          "Bagian mana yang paling mudah dan paling membingungkan?",
          "Apakah saran pada kartu sesuai dengan yang biasa Bapak atau Ibu sarankan?",
          "Apa yang ingin ditambah atau dikurangi?",
        ]} />

        {/* CTA */}
        <div className="p-8 mt-16 text-center lg-surface rounded-3xl">
          <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: 8 }}>Tertarik bekerja sama?</p>
          <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginBottom: 20 }}>Kami terbuka untuk kolaborasi riset, desain, dan pengembangan produk digital.</p>
          <button onClick={onBack} className="btn-primary" style={{ justifyContent: "center" }}>
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </main>
  );
}
