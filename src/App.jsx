// src/App.jsx
import { useMemo, useState } from "react";

import poster from "./assets/poster.jpg";

import { motion } from "framer-motion";


/* ========= Helpers ========= */
const formatIDR = (n) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

/* ========= Data ========= */
const POSTER = poster;


const LINEUP = [
  "Bernadya",
  "Denny Caknan",
  "Maliq & D’Essentials",
  "For Revenge",
  "Mikky & Zia",
  "Naykilla x Tenxi",
  "Perunggu",
  "Rizky Febian",
  "Rony Parulian",
  "Raim Laode",
  "The Lantis",
];

// Sponsor jadi TEKS, bukan logo
const SPONSORS_TEXT = [
  "Spotify","YouTube","Apple","JOOX",
  "Telkomsel","Tokopedia","Shopee","Grab","Gojek",
  "BCA","Visa","DANA","OVO","GoPay",
  "Starbucks","McD","AQUA","Indomie",
  "Wardah","Levi’s","Converse","Vans",
  "NET","TRANS TV",
];

const PAYMENT_METHODS = [
  { id: "gopay", name: "GoPay" },
  { id: "ovo", name: "OVO" },
  { id: "dana", name: "DANA" },
  { id: "bca", name: "BCA Virtual Account" },
  { id: "visa", name: "Visa / Credit Card" },
];

/* ========= App ========= */
export default function App() {
  // Ticket pricing
  const PRICE = { regular: 125_000, vip: 190_000 };

  // Global state
  const [ticketType, setTicketType] = useState("regular");
  const [qty, setQty] = useState(1);

  // Checkout state
  const [step, setStep] = useState(0); // 0: landing, 1: details, 2: payment, 3: review, 4: success
  const [buyer, setBuyer] = useState({ name: "", email: "", phone: "" });
  const [method, setMethod] = useState(PAYMENT_METHODS[0].id);
  const [processing, setProcessing] = useState(false);
  const [orderId, setOrderId] = useState("");

  const total = useMemo(() => PRICE[ticketType] * qty, [ticketType, qty]);

  // Share
  const currentUrl = typeof window !== "undefined" ? window.location.href : "http://localhost:5173/";
  const shareText =
    "Luxury Sound Festival 2025 by Rienny Entertainment — 29 Nov 2025 • Gedung Sate, Bandung.";
  const onShare = (platform) => {
    const u = encodeURIComponent(currentUrl);
    const t = encodeURIComponent(shareText);
    const url = {
      fb: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      x: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
      in: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      wa: `https://api.whatsapp.com/send?text=${t}%20${u}`,
      tg: `https://t.me/share/url?url=${u}&text=${t}`,
    }[platform];
    if (platform === "copy") {
      navigator.clipboard?.writeText(currentUrl);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Flow handlers
  const canContinueDetails =
    buyer.name.trim() && buyer.email.trim() && buyer.phone.trim() && qty > 0;

  const payNow = () => {
    // UI flow sampai sukses (belum terhubung ke payment gateway)
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setOrderId("LSF-" + Math.random().toString(36).slice(2, 8).toUpperCase());
      setStep(4); // success
    }, 1200);
  };

  const printTicket = () => {
    // Data untuk QR (dummy, berisi ringkasan)
    const payload = JSON.stringify({
      orderId,
      name: buyer.name,
      email: buyer.email,
      ticket: ticketType,
      qty,
      total,
    });
    const qrUrl =
      "https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=" +
      encodeURIComponent(payload);

    const win = window.open("", "_blank");
    if (!win) return;

    win.document.write(`
      <html>
      <head>
        <title>E-ticket - ${orderId}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
        <style>
          *{box-sizing:border-box}
          body{font-family:Poppins,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif; margin:0; background:#f7f7f8; color:#111827}
          .card{max-width:780px;margin:32px auto;background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.07);overflow:hidden;border:1px solid #eee}
          .banner{height:180px;background:linear-gradient(135deg,#0f172a,#1e293b);display:flex;align-items:flex-end;padding:24px;color:#fff}
          .title{font-size:28px;font-weight:800;letter-spacing:.2px}
          .brand{font-weight:600; opacity:.9}
          .grid{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:22px}
          .box{border:1px dashed #e5e7eb;border-radius:12px;padding:16px;background:#fff}
          .label{font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em;margin-bottom:6px}
          .value{font-weight:600}
          .footer{display:flex;justify-content:space-between;align-items:center;padding:18px 22px;border-top:1px solid #f1f5f9;background:#fafafa}
          .gold{color:#a16207}
          .pill{display:inline-block;padding:6px 12px;border-radius:999px;background:#fef3c7;color:#92400e;font-weight:600;border:1px solid #fde68a}
          img.qr{border:8px solid #fff;border-radius:14px;box-shadow:0 6px 16px rgba(0,0,0,.1)}
          @media print {.actions{display:none}}
        </style>
      </head>
      <body>
        <div class="card">
          <div class="banner">
            <div>
              <div class="brand">Rienny Entertainment</div>
              <div class="title">Luxury Sound Festival 2025</div>
            </div>
          </div>
          <div class="grid">
            <div class="box">
              <div class="label">Order ID</div>
              <div class="value">${orderId}</div>
              <div class="label" style="margin-top:12px">Nama</div>
              <div class="value">${buyer.name}</div>
              <div class="label" style="margin-top:12px">Email</div>
              <div class="value">${buyer.email}</div>
            </div>
            <div class="box" style="text-align:center">
              <img class="qr" src="${qrUrl}" alt="QR Ticket"/>
              <div style="margin-top:10px;font-size:12px;color:#6b7280">Scan di gate</div>
            </div>
            <div class="box">
              <div class="label">Jenis Tiket</div>
              <div class="value" style="text-transform:capitalize">${ticketType}</div>
              <div class="label" style="margin-top:12px">Jumlah</div>
              <div class="value">${qty}</div>
            </div>
            <div class="box">
              <div class="label">Tanggal & Lokasi</div>
              <div class="value">29 Nov 2025, 11.00—23.00 WIB<br/>Gedung Sate, Bandung</div>
            </div>
          </div>
          <div class="footer">
            <div class="pill">Total: ${formatIDR(total)}</div>
            <div class="actions">
              <button onclick="window.print()" style="padding:10px 16px;border-radius:10px;border:0;background:#f59e0b;color:#fff;font-weight:700">Cetak</button>
            </div>
          </div>
        </div>
      </body>
      </html>
    `);
    win.document.close();
    // Biarkan user klik tombol Cetak (agar popup blocker tidak marah)
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-poppins flex flex-col items-center py-10 px-5">
      {/* ===== HERO ===== */}
      <div className="w-full max-w-5xl text-center mb-10">
        <img
          src={POSTER}
          alt="Luxury Festival poster"
          className="w-full rounded-2xl shadow-lg mb-6"
        />
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Luxury Sound Festival 2025</h1>
        <p className="text-lg text-gray-600">by Rienny Entertainment</p>
      </div>

      {/* ===== DETAIL KARTU ===== */}
      <div className="w-full max-w-4xl bg-gray-50 shadow-md rounded-2xl p-8 border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold mb-1">📍 Gedung Sate, Bandung</h2>
            <p className="text-sm text-gray-600">
              Jl. Diponegoro No.22, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-sm text-gray-600">🗓️ 29 November 2025</p>
            <p className="text-sm text-gray-600">⏰ 11.00 — 23.00 WIB</p>
          </div>
        </div>

        {/* Share (ikon) */}
        <div className="mt-6 flex items-center gap-3">
          <span className="text-sm text-gray-600">Share:</span>
          <div className="flex gap-2">
            {[
              ["fb", "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg", "Facebook"],
              ["x", "https://upload.wikimedia.org/wikipedia/commons/5/53/X_logo_2023_original.svg", "X"],
              ["in", "https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg", "LinkedIn"],
              ["wa", "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg", "WhatsApp"],
              ["tg", "https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg", "Telegram"],
            ].map(([key, src, alt]) => (
              <button
                key={key}
                onClick={() => onShare(key)}
                className="h-10 w-10 rounded-full bg-white border border-gray-200 grid place-items-center shadow hover:shadow-md hover:scale-105 transition"
                title={`Share to ${alt}`}
              >
                <img src={src} alt={alt} className="h-5 w-5" />
              </button>
            ))}
            <button
              onClick={() => onShare("copy")}
              className="h-10 w-10 rounded-full bg-white border border-gray-200 grid place-items-center shadow hover:shadow-md hover:scale-105 transition"
              title="Copy link"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-gray-700">
                <path
                  fill="currentColor"
                  d="M10 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2V9a3 3 0 0 0-3-3h-3V4Zm-4 6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8Z"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Ticket selection */}
        <div className="mt-8">
          <h3 className="text-2xl font-semibold mb-4 text-gray-800 text-center">🎟️ Ticket Options</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-2xl shadow border ${ticketType === "regular" ? "border-yellow-400" : "border-gray-200"} bg-white`}>
              <h4 className="text-xl font-semibold mb-2 text-gray-900">Regular</h4>
              <p className="text-gray-600 mb-4">
                Akses area umum & panggung utama. Pengalaman seru bareng musisi favoritmu.
              </p>
              <p className="text-lg font-semibold text-gray-800 mb-4">{formatIDR(125000)}</p>
              <button
                onClick={() => setTicketType("regular")}
                className="bg-yellow-600 text-white px-6 py-3 rounded-full font-medium hover:bg-yellow-700 transition"
              >
                Pilih Regular
              </button>
            </div>
            <div className={`p-6 rounded-2xl shadow border ${ticketType === "vip" ? "border-yellow-500" : "border-yellow-200"} bg-yellow-50`}>
              <h4 className="text-xl font-semibold mb-2 text-gray-900">VIP</h4>
              <p className="text-gray-700 mb-4">
                Area eksklusif, kursi prioritas & fast entry gate. Pengalaman premium penuh gaya.
              </p>
              <p className="text-lg font-semibold text-gray-900 mb-4">{formatIDR(190000)}</p>
              <button
                onClick={() => setTicketType("vip")}
                className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition"
              >
                Pilih VIP
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-600">Jumlah</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-24 rounded-lg border-gray-300 focus:border-yellow-600 focus:ring-yellow-600"
              />
            </div>
            <div className="ml-auto w-full sm:w-auto bg-gray-100 rounded-xl px-4 py-2 border border-gray-200">
              <p className="text-xs text-gray-500">Total</p>
              <p className="font-semibold">{formatIDR(total)}</p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="w-full sm:w-auto bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Pesan Tiket
            </button>
          </div>
        </div>
      </div>

      {/* ===== ABOUT ===== */}
      <section className="max-w-4xl mt-12 text-center leading-relaxed">
        <h3 className="text-2xl font-semibold mb-3 text-gray-800">About this experience</h3>
        <p className="text-gray-600">
          Luxury Sound Festival hadir di Bandung menghadirkan line-up artis pilihan dengan tata panggung dan
          audio kelas festival. Nikmati suasana hangat akhir November di ikon kota: Gedung Sate.
        </p>
      </section>

      {/* ===== RULES & POLICY ===== */}
      <section className="max-w-4xl w-full mt-10 text-left">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800 text-left">Rules and policy</h3>

        <h4 className="font-semibold text-gray-900 mb-2">Aturan yang Harus Dipatuhi (DOs)</h4>
        <p className="text-gray-600 mb-2">
          Ini adalah hal-hal yang diizinkan dan disarankan untuk dibawa atau dilakukan:
        </p>
        <ul className="space-y-1 text-gray-700 mb-6">
          <li>• Peralatan salat: Bawa perlengkapan salat Anda sendiri jika diperlukan.</li>
          <li>• Menjaga pasangan: Jaga dan lindungi pasangan Anda selama acara.</li>
          <li>• Membawa identitas diri: Pastikan Anda membawa kartu identitas (KTP, SIM, atau lainnya) yang masih berlaku.</li>
          <li>• Menjaga kebersihan: Bantu menjaga kebersihan area acara dengan membuang sampah pada tempatnya.</li>
          <li>• Menggunakan transportasi umum: Disarankan untuk menggunakan transportasi umum untuk datang ke lokasi.</li>
          <li>• Jas hujan: Bawa jas hujan sekali pakai, terutama untuk antisipasi jika turun hujan.</li>
          <li>• Menjaga kebahagiaan: Jaga suasana hati Anda tetap positif agar bisa menikmati acara.</li>
          <li>• Kondisi fisik dan mental baik: Pastikan Anda dalam kondisi sehat dan bugar.</li>
          <li>• Obat pribadi: Bawa obat-obatan pribadi yang rutin Anda konsumsi.</li>
          <li>• Anak di bawah 100cm gratis: anak-anak dengan tinggi di bawah 100cm tidak perlu membeli tiket.</li>
        </ul>

        <h4 className="font-semibold text-gray-900 mb-2">Aturan yang Dilarang (DON’Ts)</h4>
        <p className="text-gray-600 mb-2">Ini adalah hal-hal yang tidak diizinkan di dalam area acara:</p>
        <ul className="space-y-1 text-gray-700">
          <li>• Makanan dan minuman dari luar: Tidak diperbolehkan membawa makanan dan minuman dari luar.</li>
          <li>• Rokok dan vape: Merokok dan menggunakan vape tidak diizinkan.</li>
          <li>• Kamera profesional: Dilarang membawa kamera profesional seperti DSLR atau mirrorless.</li>
          <li>• Drone: Penggunaan atau membawa drone dilarang.</li>
          <li>• Korek api, flare, dan bahan bakar lainnya: Barang-barang yang mudah terbakar tidak diizinkan.</li>
          <li>• Senjata tajam: Dilarang membawa segala jenis senjata tajam.</li>
          <li>• Payung, kursi lipat, selimut, atau tenda: Barang-barang ini tidak diizinkan karena dapat mengganggu penonton lain.</li>
          <li>• Obat-obatan terlarang: Dilarang keras membawa atau menggunakan narkotika dan obat-obatan terlarang.</li>
          <li>• Hewan peliharaan: Tidak diperbolehkan membawa hewan peliharaan.</li>
          <li>• Tiang, tongkat, atau tripod: Dilarang membawa tongkat selfie, tiang bendera, atau tripod.</li>
          <li>• Minuman beralkohol: Tidak diizinkan membawa atau mengonsumsi minuman beralkohol.</li>
        </ul>
      </section>

      {/* ===== LINEUP ===== */}
      <section className="max-w-5xl mt-14 w-full text-center">
        <h3 className="text-3xl font-bold mb-6 text-gray-900">✨ Performer Lineup ✨</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {LINEUP.map((artist, i) => (
            <div
              key={i}
              className="bg-yellow-50 hover:bg-yellow-100 p-4 rounded-xl shadow hover:shadow-lg transition border border-yellow-200"
            >
              <p className="font-medium text-gray-800">{artist}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SPONSORS (TEXT CHIPS) ===== */}
      <section className="max-w-6xl mt-14 w-full text-center">
        <h3 className="text-3xl font-bold mb-6 text-gray-900">💫 Supported by</h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {SPONSORS_TEXT.map((name, idx) => (
            <span
              key={idx}
              className="px-4 py-2 rounded-full border border-yellow-200 bg-yellow-50 text-gray-800 shadow-sm hover:shadow-md"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="mt-16 text-gray-500 text-sm text-center border-t pt-6 w-full">
        <p>© 2025 Rienny Entertainment. All rights reserved.</p>
      </footer>

      {/* ===== MODAL CHECKOUT (Stepper) ===== */}
      {step > 0 && step < 5 && (
        <div className="fixed inset-0 bg-black/40 z-50 grid place-items-center px-4">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Header */}
            <div className="px-6 py-4 border-b flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Checkout</p>
                <h4 className="text-lg font-semibold">Luxury Sound Festival 2025</h4>
              </div>
              <button
                onClick={() => setStep(0)}
                className="h-8 w-8 grid place-items-center rounded-full hover:bg-gray-100"
                aria-label="close"
              >
                ✕
              </button>
            </div>

            {/* Step indicator */}
            <div className="px-6 py-3 flex items-center gap-4 text-sm">
              {["Data Diri", "Pembayaran", "Review", "Selesai"].map((s, i) => {
                const active = step - 1 === i;
                const done = step - 1 > i;
                return (
                  <div key={i} className="flex items-center gap-2">
                    <div
                      className={`h-7 w-7 rounded-full grid place-items-center text-white
                      ${done ? "bg-green-500" : active ? "bg-yellow-600" : "bg-gray-300"}`}
                    >
                      {done ? "✓" : i + 1}
                    </div>
                    <span className={`${active ? "font-semibold" : "text-gray-500"}`}>{s}</span>
                    {i < 3 && <div className="w-10 h-[2px] bg-gray-200 mx-2" />}
                  </div>
                );
              })}
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              {/* Step 1: buyer details */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Nama Lengkap</label>
                      <input
                        className="mt-1 w-full rounded-lg border-gray-300 focus:border-yellow-600 focus:ring-yellow-600"
                        value={buyer.name}
                        onChange={(e) => setBuyer({ ...buyer, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Email</label>
                      <input
                        type="email"
                        className="mt-1 w-full rounded-lg border-gray-300 focus:border-yellow-600 focus:ring-yellow-600"
                        value={buyer.email}
                        onChange={(e) => setBuyer({ ...buyer, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">No. HP</label>
                      <input
                        className="mt-1 w-full rounded-lg border-gray-300 focus:border-yellow-600 focus:ring-yellow-600"
                        value={buyer.phone}
                        onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Jenis Tiket</label>
                      <select
                        className="mt-1 w-full rounded-lg border-gray-300 focus:border-yellow-600 focus:ring-yellow-600"
                        value={ticketType}
                        onChange={(e) => setTicketType(e.target.value)}
                      >
                        <option value="regular">Regular — {formatIDR(125000)}</option>
                        <option value="vip">VIP — {formatIDR(190000)}</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-600">Jumlah</label>
                    <input
                      type="number"
                      min={1}
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                      className="w-24 rounded-lg border-gray-300 focus:border-yellow-600 focus:ring-yellow-600"
                    />
                    <div className="ml-auto bg-gray-100 rounded-xl px-4 py-2 border border-gray-200">
                      <p className="text-xs text-gray-500">Total</p>
                      <p className="font-semibold">{formatIDR(total)}</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button onClick={() => setStep(0)} className="px-4 py-2 rounded-lg border">
                      Batal
                    </button>
                    <button
                      disabled={!canContinueDetails}
                      onClick={() => setStep(2)}
                      className={`px-5 py-2 rounded-lg text-white ${canContinueDetails ? "bg-yellow-600 hover:bg-yellow-700" : "bg-gray-300"}`}
                    >
                      Lanjutkan
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: payment method */}
              {step === 2 && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 mb-2">Pilih metode pembayaran:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PAYMENT_METHODS.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={`flex items-center gap-3 border rounded-xl px-4 py-3 hover:shadow
                        ${method === m.id ? "border-yellow-600 bg-yellow-50" : "border-gray-200 bg-white"}`}
                      >
                        <span className="font-medium">{m.name}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button onClick={() => setStep(1)} className="px-4 py-2 rounded-lg border">
                      Kembali
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="px-5 py-2 rounded-lg text-white bg-yellow-600 hover:bg-yellow-700"
                    >
                      Lanjutkan
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: review */}
              {step === 3 && (
                <div className="space-y-4">
                  <h5 className="font-semibold">Ringkasan Pesanan</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-xl border p-4">
                      <p className="text-sm text-gray-500 mb-1">Data Pemesan</p>
                      <p className="font-medium">{buyer.name}</p>
                      <p className="text-sm text-gray-600">{buyer.email}</p>
                      <p className="text-sm text-gray-600">{buyer.phone}</p>
                    </div>
                    <div className="rounded-xl border p-4">
                      <p className="text-sm text-gray-500 mb-1">Detail Tiket</p>
                      <p className="font-medium capitalize">{ticketType}</p>
                      <p className="text-sm text-gray-600">Qty: {qty}</p>
                      <p className="mt-2 font-semibold">Total: {formatIDR(total)}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border p-4">
                    <p className="text-sm text-gray-500 mb-1">Pembayaran</p>
                    <div className="flex items-center gap-3">
                      <span className="font-medium">
                        {PAYMENT_METHODS.find((x) => x.id === method)?.name}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button onClick={() => setStep(2)} className="px-4 py-2 rounded-lg border">
                      Kembali
                    </button>
                    <button
                      onClick={payNow}
                      disabled={processing}
                      className={`px-5 py-2 rounded-lg text-white ${processing ? "bg-gray-300" : "bg-yellow-600 hover:bg-yellow-700"}`}
                    >
                      {processing ? "Memproses..." : "Bayar Sekarang"}
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: success */}
              {step === 4 && (
                <div className="text-center py-6">
                  <div className="mx-auto h-14 w-14 rounded-full bg-green-100 text-green-600 grid place-items-center text-2xl mb-3">
                    ✓
                  </div>
                  <h5 className="text-xl font-semibold mb-1">Pembayaran Berhasil</h5>
                  <p className="text-gray-600">
                    Order ID: <span className="font-mono">{orderId}</span>
                  </p>
                  <p className="text-gray-600 mt-1">
                    E-ticket telah dikirim ke <span className="font-medium">{buyer.email}</span>
                  </p>
                  <div className="flex justify-center gap-3 mt-5">
                    <button onClick={() => setStep(0)} className="px-4 py-2 rounded-lg border">
                      Tutup
                    </button>
                    <button
                      onClick={printTicket}
                      className="px-5 py-2 rounded-lg text-white bg-yellow-600 hover:bg-yellow-700"
                    >
                      Cetak Tiket
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
