import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

type Category = {
  id: number;
  name: string;
};

const TABLE_HEADERS = ["No", "Nama Kategori", "Aksi"];

export default function CategoryIndex() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`);
      if (!response.ok) throw new Error("Gagal mengambil data");
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      setError("Gagal memuat data kategori");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    const konfirmasi = confirm("Yakin ingin menghapus kategori ini?");
    if (!konfirmasi) return;

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message);
        setTimeout(() => setError(null), 3000);
        return;
      }

      setSuccess("Category berhasil dihapus!");
      setTimeout(() => setSuccess(null), 3000);
      fetchCategories();
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menghapus");
      setTimeout(() => setError(null), 3000);
    }
  };

  return (
    <div className="px-7 py-8 max-w-5xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between items-start mb-7">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-0.5 bg-[#7B1D3F] rounded-full inline-block" />
            <span className="text-[10px] font-semibold text-[#7B1D3F] tracking-widest uppercase">
              Manajemen
            </span>
          </div>
          <h1 className="text-2xl font-bold text-[#1a0a10] tracking-tight">Kategori Event</h1>
          <p className="text-sm text-gray-400 mt-1">Kelola kategori event</p>
        </div>

        <Link
          to="/dashboard/category/create"
          className="flex items-center gap-1.5 bg-[#7B1D3F] hover:bg-[#9e2550] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors shadow-sm"
        >
          <span className="text-lg leading-none">+</span>
          Add New Category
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
      {loading && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-yellow-200 bg-yellow-50 text-yellow-700 text-sm font-medium">
          Memuat data...
        </div>
      )}

      {/* TABLE CARD */}
      {!loading && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {TABLE_HEADERS.map((h) => (
                    <th
                      key={h}
                      className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 px-4 py-3 text-left whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {categories.map((cat, index) => (
                  <tr
                    key={cat.id}
                    className="border-b border-gray-50 hover:bg-rose-50/40 transition-colors"
                  >
                    <td className="px-4 py-3.5 text-sm text-gray-400 w-10">{index + 1}</td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-[#1a0a10]">{cat.name}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex gap-2">
                        <Link
                          to={`/dashboard/category/update/${cat.id}`}
                          className="text-xs font-semibold px-3 py-1.5 rounded-md border border-yellow-300 bg-yellow-50 text-yellow-700 hover:bg-yellow-100 transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          className="text-xs font-semibold px-3 py-1.5 rounded-md border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {categories.length === 0 && (
            <div className="flex flex-col items-center justify-center py-14 gap-2">
              <span className="text-3xl">🗂️</span>
              <p className="text-sm text-gray-400 font-medium">Belum ada kategori</p>
              <p className="text-xs text-gray-300">Tambah kategori pertama kamu</p>
            </div>
          )}

          {/* Footer Info */}
          <div className="px-4 py-3 border-t border-gray-50 bg-gray-50/30">
            <span className="text-xs text-gray-400">
              Menampilkan <b>{categories.length}</b> kategori terdaftar
            </span>
          </div>
        </div>
      )}
    </div>
  );
}