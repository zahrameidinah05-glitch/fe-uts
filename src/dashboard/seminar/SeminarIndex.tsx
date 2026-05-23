import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Pembicara = {
  id: number;
  name: string;
  role: string;
};

export default function SeminarIndex() {
  const [pembicara, setPembicara] = useState<Pembicara[]>([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPembicara();
  }, []);

  const fetchPembicara = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara`);
      if (!response.ok) throw new Error("Gagal mengambil data");
      const data = await response.json();
      setPembicara(data);
    } catch (err) {
      setError("Gagal memuat data pembicara");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const konfirmasi = confirm("Yakin ingin menghapus pembicara ini?");
    if (!konfirmasi) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message);
        setTimeout(() => setError(null), 3000);
        return;
      }

      setSuccess("Pembicara berhasil dihapus!");
      setTimeout(() => setSuccess(null), 3000);
      fetchPembicara();
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menghapus");
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div className="px-7 py-8 max-w-5xl mx-auto font-sans">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <span className="text-[10px] font-semibold text-[#7B1D3F] tracking-widest uppercase">Manajemen</span>
          <h1 className="text-3xl font-bold text-[#1a0a10] tracking-tight">Pembicara</h1>
          <p className="text-sm text-gray-400 mt-1">Kelola dan pantau semua daftar pembicara event</p>
        </div>
        <Link
          to="/dashboard/seminar/speaker"
          className="bg-[#7B1D3F] hover:bg-[#9e2550] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md transition-all"
        >
          + Add New Pembicara
        </Link>
      </div>

      {/* ALERTS */}
      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          {success}
        </div>
      )}
      {error && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      {/* TABLE CARD */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden p-6">
        {loading ? (
          <p className="text-center py-10 text-gray-400 text-sm">Memuat data pembicara...</p>
        ) : pembicara.length === 0 ? (
          <p className="text-center py-10 text-gray-400 text-sm">Belum ada pembicara yang terdaftar.</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-xs uppercase tracking-wider border-b">
                <th className="pb-4">#</th>
                <th className="pb-4">Nama</th>
                <th className="pb-4">Role</th>
                <th className="pb-4 text-center w-40">Aksi</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {pembicara.map((item, index) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 text-gray-400">{index + 1}</td>
                  <td className="py-4 font-semibold text-gray-900">{item.name}</td>
                  <td className="py-4 text-gray-600">{item.role}</td>
                  <td className="py-4">
                    <div className="flex justify-center items-center gap-4">
                      <Link
                        to={`/dashboard/seminar/speaker/update/${item.id}`}
                        className="text-blue-600 hover:text-blue-800 font-semibold text-xs transition-colors"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-800 font-semibold text-xs transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}