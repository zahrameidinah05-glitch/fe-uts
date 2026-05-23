import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import InputText from "../../components/ui/InputText";
import { Button } from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import InputSelectEvent from "../../components/ui/Select";
import InputDate from "../../components/ui/InputDate";
import Textarea from "../../components/ui/TextArea";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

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

export default function EventUpdate() {
  const { id } = useParams();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onChange" });

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/events/${id}`);
        if (!response.ok) throw new Error("Gagal mengambil data");
        const data = await response.json();
        setValue("nama", data.name);
        setValue("category", String(data.categoryId));
        setValue("pembicara", String(data.pembicaraId));
        setValue("date", new Date(data.tanggal).toISOString().split("T")[0]);
        setValue("bio", data.description);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/events/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.nama,
          categoryId: Number(data.category),
          pembicaraId: Number(data.pembicara),
          tanggal: data.date,
          description: data.bio,
        }),
      });

      if (!response.ok) throw new Error("Gagal mengupdate event");

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan, coba lagi");
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center h-48 text-gray-500">
      Memuat data...
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6 text-[#7B1D3F]">Update Event</h2>

      {success && (
        <div className="mb-4 px-4 py-3 rounded-lg border border-green-200 bg-green-50 text-green-700 text-sm font-medium">
          Event berhasil diupdate!
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          label="Simpan Perubahan"
          variant="primary"
          className="w-full bg-[#7B1D3F] text-white py-2 rounded hover:bg-[#5a1530] font-semibold transition-colors"
        />
      </form>
    </div>
  );
}