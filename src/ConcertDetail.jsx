export default function ConcertDetail() {
  return (
    <div className="min-h-screen bg-[#1E1B18] text-[#F5EBD0] flex justify-center py-16 px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-3 gap-10">
        
        {/* Kiri: Info konser */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-4xl font-bold text-[#E0C570] tracking-wide">
            Harmony Fest 2025
          </h2>
          <p className="text-sm text-[#C8A951]/90">by Harmony Entertainment</p>

          <div className="space-y-3 mt-6 text-[#F5EBD0]/90">
            <div className="flex items-start gap-2">
              <span>📍</span>
              <p>
                <b>GEDUNG SATE BANDUNG</b> <br />
                Jl. Diponegoro No.22, Citarum, Bandung Wetan, Kota Bandung, Jawa Barat
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span>🕓</span>
              <p>29 November 2025, 11.00 - 23.00 WIB</p>
            </div>
          </div>

          <hr className="my-5 border-[#C8A951]/30" />

          <h3 className="text-xl font-semibold text-[#E0C570]">About this experience</h3>
          <p className="leading-relaxed opacity-90">
            Harmony Fest adalah festival musik di Bandung yang menghadirkan musisi lokal dan nasional
            dengan suasana klasik dan hangat di ikon kota Gedung Sate. Nikmati harmoni musik, budaya,
            dan suasana Bandung yang elegan.
          </p>

          <div className="mt-5">
            <span className="bg-[#C8A951]/20 text-[#E0C570] text-sm px-3 py-1 rounded-full">
              Entertainment & Performance
            </span>
          </div>
        </div>

        {/* Kanan: Gambar dan tiket */}
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1518972559570-0b3a5ed81b48?q=80&w=800"
            alt="Harmony Fest"
            className="rounded-xl shadow-xl w-full object-cover mb-5 border border-[#C8A951]/30"
          />
          <div className="bg-[#2A2623] shadow-md rounded-lg p-5 text-center w-full">
            <p className="text-sm mb-2 text-[#F5EBD0]">
              From IDR <b className="text-[#E0C570]">75K</b>
            </p>
            <button className="bg-[#C8A951] text-[#1E1B18] w-full py-2 rounded-md font-semibold hover:bg-[#E0C570] transition-all duration-300">
              Pesan Tiket 🎟️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
