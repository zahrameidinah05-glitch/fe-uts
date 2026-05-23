import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import InputText from "../../components/ui/InputText";
import { Button } from "../../components/ui/Button";

type FormData = {
  nama: string;
  role: string;
};

const schema = z.object({
  nama: z.string().min(1, "Nama harus diisi"),
  role: z.string().min(1, "Role harus diisi"),
});

export default function UpdateSpeaker() {
  const { id } = useParams();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    const fetchPembicara = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara/${id}`);
        if (!response.ok) throw new Error("Gagal mengambil data");
        const data = await response.json();
        setValue("nama", data.name);
        setValue("role", data.role);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPembicara();
  }, [id]);

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.nama, role: data.role }),
      });

      if (!response.ok) throw new Error("Gagal mengupdate pembicara");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  if (loading) return (
    <div className="p-10 text-center text-gray-500">Memuat data...</div>
  );

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6 text-[#7B1D3F]">Update Pembicara</h2>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          Pembicara berhasil diupdate!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <InputText
          label="Nama Speaker"
          nama="nama"
          register={register}
          error={errors.nama?.message}
        />
        <InputText
          label="Role"
          nama="role"
          register={register}
          error={errors.role?.message}
        />
        <Button
          label="Simpan Perubahan"
          variant="primary"
          className="w-full bg-[#7B1D3F] text-white py-3 rounded-lg font-bold hover:bg-[#5a1530] transition-all disabled:bg-gray-400"
        />
      </form>
    </div>
  );
}