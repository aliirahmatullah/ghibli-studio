import { createContext, useState, useEffect } from "react";

// menaruh data agar bisa dipakai di halaman mana saja tanpa perlu fetch berulang-ulang.
export const GhibliContext = createContext();

// Komponen yang dibungkus oleh Provider ini akan bisa mengambil/membaca data dari context
export const GhibliProvider = ({ children }) => {
  const [films, setFilms] = useState([]); // Menyimpan daftar film
  const [people, setPeople] = useState([]); // Menyimpan daftar karakter
  const [loading, setLoading] = useState(true); // Status loading, awalnya true karena sedang ambil data
  const [error, setError] = useState(null); // Menyimpan pesan error jika gagal ambil data

  useEffect(() => {
    // Fungsi async untuk mengambil data (butuh waktu proses)
    const fetchData = async () => {
      setLoading(true); // Mulai loading
      setError(null); // Kosongkan error sebelumnya (jika ada)

      try {
        // Promise.all digunakan agar kita bisa melakukan 2 fetch (film & orang) sekaligus,
        // prosesnya jauh lebih cepat daripada satu per satu.
        const [filmsRes, peopleRes] = await Promise.all([
          fetch("https://ghibliapi.vercel.app/films"),
          fetch("https://ghibliapi.vercel.app/people"),
        ]);

        // Mengecek apakah respon dari server OK (berhasil)
        if (!filmsRes.ok || !peopleRes.ok) {
          throw new Error("Gagal mengambil data dari API Studio Ghibli");
        }

        // Mengubah data menjadi JSON
        const filmsData = await filmsRes.json();
        const peopleData = await peopleRes.json();

        // Menyimpan data JSON tersebut ke dalam state
        setFilms(filmsData);
        setPeople(peopleData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Mengirimkan data ke komponen children
  return (
    <GhibliContext.Provider value={{ films, people, loading, error }}>
      {children}
    </GhibliContext.Provider>
  );
};
