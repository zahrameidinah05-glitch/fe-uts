import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import InputText from "../../components/ui/InputText";
import Button from "../../components/ui/Button";
import { z } from "zod";

type FormData = {
  nama: string;
};

const schema = z.object({
  nama: z.string().min(1, "Nama Category harus diisi"),
});

export default function CategoryCreate() {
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
      const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: data.nama }),
      });

      if (!response.ok) throw new Error("Gagal menambahkan category");

      reset();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border border-gray-100 rounded-xl shadow-sm bg-white">
      <h1 className="text-2xl font-bold mb-2 text-[#1a0a10]">New Category</h1>
      <p className="text-sm text-gray-500 mb-6">
        Digunakan untuk mengelompokkan produk atau konten ke dalam kategori tertentu.
      </p>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          Category berhasil ditambahkan
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <InputText
          label="Nama Category"
          nama="nama"
          register={register}
          error={errors.nama?.message}
        />
        <Button
          label="Simpan Category"
          variant="primary"
          className="bg-[#7B1D3F] text-white py-2.5 rounded-lg hover:bg-[#9e2550] transition font-semibold mt-4 shadow-sm disabled:opacity-50 cursor-pointer text-sm"
        />
      </form>
    </div>
  );
}