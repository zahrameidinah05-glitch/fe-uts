import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputText from "../../components/ui/InputText";
import { Button } from "../../components/ui/Button";
import { useState } from "react";

type FormData = {
  nama: string;
  role: string;
};

const schema = z.object({
  nama: z.string().min(1, "Nama harus diisi"),
  role: z.string().min(1, "Role harus diisi"),
});

export default function SpeakerCreate() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pembicara`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.nama, role: data.role }),
      });

      if (!response.ok) throw new Error("Gagal menambahkan pembicara");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      reset();
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border border-gray-100 rounded-xl shadow-sm bg-white">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#1a0a10]">New Pembicara</h1>
        <p className="text-sm text-gray-500 mt-1">Masukkan informasi lengkap pembicara event.</p>
      </div>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          Pembicara berhasil ditambahkan!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
          label="Simpan Pembicara"
          variant="primary"
          className="bg-[#7B1D3F] text-white py-2.5 rounded-lg hover:bg-[#9e2550] transition font-semibold mt-2 shadow-sm disabled:opacity-50 cursor-pointer"
        />
      </form>
    </div>
  );
}