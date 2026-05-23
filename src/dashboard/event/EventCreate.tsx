import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputText from "../../components/ui/InputText";
import { Button } from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import InputSelectEvent from "../../components/ui/Select";
import InputDate from "../../components/ui/InputDate";
import Textarea from "../../components/ui/TextArea";
import { useState } from "react";

type FormData = {
  nama: string;
  category: string;
  pembicara: string;
  date: string;
  bio: string;
};

const schema = z.object({
  nama: z.string().min(1, "Nama harus diisi"),
  category: z.string().min(1, "Category harus dipilih"),
  pembicara: z.string().min(1, "Pembicara harus dipilih"),
  date: z.string().min(1, "Tanggal harus diisi"),
  bio: z.string().max(100, "Bio maksimal 100 karakter"),
});

export default function EventCreate() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onChange" });

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.nama,
          categoryId: Number(data.category),
          pembicaraId: Number(data.pembicara),
          tanggal: data.date,
          description: data.bio,
        }),
      });

      if (!response.ok) throw new Error("Gagal menambahkan event");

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
        <h1 className="text-2xl font-bold text-[#1a0a10]">New Event</h1>
        <p className="text-sm text-gray-500 mt-1">Masukkan informasi lengkap mengenai event baru.</p>
      </div>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          Event berhasil ditambahkan!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <InputText
          label="Nama Event"
          nama="nama"
          register={register}
          error={errors.nama?.message}
        />

        <InputSelectEvent
          label="Pilih Category"
          nama="category"
          register={register}
          setValue={setValue}
          error={errors.category?.message}
          endpoint="categories"
        />

        <InputSelectEvent
          label="Pilih Pembicara"
          nama="pembicara"
          register={register}
          setValue={setValue}
          error={errors.pembicara?.message}
          endpoint="pembicara"
        />

        <InputDate
          label="Tanggal Event"
          nama="date"
          register={register}
          setValue={setValue}
          error={errors.date?.message}
        />

        <Textarea
          label="Deskripsi Event"
          nama="bio"
          register={register}
          error={errors.bio?.message}
        />

        <Button
          label="Simpan Event Baru"
          variant="primary"
          className="bg-[#7B1D3F] text-white py-2.5 rounded-lg hover:bg-[#9e2550] transition font-semibold mt-2 shadow-sm disabled:opacity-50 cursor-pointer text-sm"
        />
      </form>
    </div>
  );
}