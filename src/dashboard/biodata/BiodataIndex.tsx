import { User, Hash, Users, Monitor, Building2, MapPin, Mail, Phone, Globe } from "lucide-react";

export default function BiodataIndex() {
  const biodata = [
    { label: "Nama Lengkap", value: "Zahra Meidinah Tahsya", icon: <User size={22} /> },
    { label: "NIM", value: "24090001", icon: <Hash size={22} /> },
    { label: "Status", value: "Mahasiswa TI Semester 4", icon: <Users size={22} /> },
    { label: "Program Studi", value: "D4 Teknik Informatika", icon: <Monitor size={22} /> },
    { label: "Universitas", value: "Universitas Harkat Negeri", icon: <Building2 size={22} /> },
    { label: "Alamat", value: "Kaligangsa Kulon, Brebes, Jawa Tengah", icon: <MapPin size={22} /> },
    { label: "Email", value: "zahrameidinah05@gmail.com", icon: <Mail size={22} /> },
    { label: "Telepon", value: "0896-7316-9299", icon: <Phone size={22} /> },
    { label: "GitHub", value: "https://github.com/zahrameidinah05-glitch", icon: <Globe size={22} />, isLink: true },
    { label: "Live Demo Vercel", value: "https://vercel.com/zahrameidinah05-7409s-projects", icon: <Globe size={22} />, isLink: true },
  ];

  return (
    <div className="min-h-[80vh] bg-gray-50 p-6 flex justify-center items-start">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

        {/* BANNER */}
        <div className="bg-gradient-to-r from-[#7A1C3D] to-[#A52A5A] px-10 py-10 flex flex-col md:flex-row items-center gap-6">
          <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-lg shrink-0">
            <User size={55} className="text-[#7A1C3D]" />
          </div>
          <div className="text-white text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight">Zahra Meidinah Tahsya</h1>
            <p className="text-rose-100/90 text-lg mt-1 font-medium">Mahasiswa TI Semester 4</p>
            <p className="text-rose-100/70 text-sm mt-0.5">D4 Teknik Informatika — Universitas Harkat Negeri</p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8">
            {biodata.map((item, index) => (
              <div
                key={item.label}
                className={`flex items-start gap-4 border-b border-gray-200 pb-5
                  ${index === biodata.length - 1 && biodata.length % 2 !== 0 ? "md:col-span-2" : ""}
                `}
              >
                <div className="p-2.5 bg-rose-50 rounded-xl text-[#7A1C3D] shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {item.label}
                  </h3>
                  {item.isLink ? (
                    <a
                      href={item.value}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#7A1C3D] font-bold text-base mt-0.5 block hover:underline"
                    >
                      {item.label === "GitHub" ? "Lihat GitHub" : "Buka Website Online"}
                    </a>
                  ) : (
                    <p className="text-gray-800 font-semibold text-base mt-0.5">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-[11px] text-gray-400">
            Aplikasi ini dibuat sebagai syarat pemenuhan Ujian Akhir Semester Genap TA 2025/2026.
          </div>
        </div>

      </div>
    </div>
  );
}