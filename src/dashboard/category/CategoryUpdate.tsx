import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import InputText from "../../components/ui/InputText";
import Button from "../../components/ui/Button";
import { z } from "zod";

type FormData = {
  nama: string;
};

const schema = z.object({
  nama: z.string().min(1, "Nama Category harus diisi"),
});

export default function CategoryUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/categories/${id}`);
        if (!response.ok) throw new Error("Gagal mengambil data");
        const data = await response.json();
        setValue("nama", data.name);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id]);

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: data.nama }),
      });

      if (!response.ok) throw new Error("Gagal mengupdate category");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48 text-gray-500">
        Memuat data...
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto bg-white p-8 rounded-xl shadow-md border border-slate-100 mt-10">
      <h1 className="text-2xl font-bold text-[#7B1D3F] mb-6">Update Category</h1>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          Category berhasil diupdate!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <InputText
          label="Nama Category"
          nama="nama"
          register={register}
          error={errors.nama?.message}
        />

        <div className="flex gap-4 pt-2">
          <Button
            label={isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
            variant="primary"
            className="flex-1 bg-[#7B1D3F] text-white py-3 rounded-lg font-bold hover:bg-[#5a1530] transition-all disabled:bg-gray-300"
          />
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex-1 bg-white text-gray-700 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-50 transition-all"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}