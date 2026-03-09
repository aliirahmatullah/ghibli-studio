import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import CardComp from "../components/CardComp";
import { Spinner, Button } from "flowbite-react";
import { HiArrowLeft } from "react-icons/hi";

// Komponen Halaman Detail Karakter
// Menggunakan fetch API dengan params ID untuk mengambil data 1 karakter spesifik
export default function PeopleDetail() {
  // 1. Mengambil parameter ID dari URL (misal: /peoples/xyz-123)
  const { id } = useParams();

  // 2. State lokal untuk menyimpan data karakter, film, loading, dan error
  const [person, setPerson] = useState(null);
  const [filmsAppearedIn, setFilmsAppearedIn] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. useEffect untuk fetch data dari API menggunakan params ID
  // Dipanggil setiap kali parameter 'id' di URL berubah
  useEffect(() => {
    const fetchPeopleDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch 1 karakter spesifik menggunakan API params: /people/{id}
        const personRes = await fetch(
          `https://ghibliapi.vercel.app/people/${id}`,
        );
        if (!personRes.ok) throw new Error("Gagal mengambil data karakter");
        const personData = await personRes.json();
        setPerson(personData);

        // Fetch semua film untuk mencari film yang dibintangi karakter ini
        // Menggunakan ?fields= params untuk optimasi data yang diambil
        const filmsRes = await fetch(
          `https://ghibliapi.vercel.app/films?fields=id,title,director,release_date,description`,
        );
        if (!filmsRes.ok) throw new Error("Gagal mengambil data film");
        const filmsData = await filmsRes.json();

        // Filter film yang dibintangi karakter ini berdasarkan ID
        const personFilmIds = personData.films.map((filmUrl) =>
          filmUrl.split("/").pop(),
        );
        const filtered = filmsData.filter((f) => personFilmIds.includes(f.id));
        setFilmsAppearedIn(filtered);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPeopleDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="xl" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
  }

  if (!person) {
    return (
      <div className="container mx-auto px-4 mt-18 text-center text-xl">
        Character not found.
      </div>
    );
  }

  // 4. Merender Tampilan Detail
  return (
    <div className="container mx-auto px-4 mt-18 mb-10 max-w-6xl">
      {/* Tombol Back */}
      <div className="mb-6">
        <Link to="/peoples">
          <Button color="light" className="flex items-center gap-2">
            <HiArrowLeft /> Back to Characters
          </Button>
        </Link>
      </div>

      {/* Profil Karakter */}
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center text-gray-900 dark:text-white border-b pb-4">
          {person.name}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xl mx-auto w-fit">
          <div className="space-y-4">
            <p>
              <span className="font-bold text-gray-500 w-32 inline-block">
                Age:
              </span>{" "}
              {person.age || "Unknown"}
            </p>
            <p>
              <span className="font-bold text-gray-500 w-32 inline-block">
                Gender:
              </span>{" "}
              {person.gender || "Unknown"}
            </p>
          </div>
          <div className="space-y-4">
            <p>
              <span className="font-bold text-gray-500 w-32 inline-block">
                Eye Color:
              </span>{" "}
              {person.eye_color}
            </p>
            <p>
              <span className="font-bold text-gray-500 w-32 inline-block">
                Hair Color:
              </span>{" "}
              {person.hair_color}
            </p>
          </div>
        </div>
      </div>

      {/* Daftar Kartu Film yang Dibintangi */}
      {filmsAppearedIn.length > 0 && (
        <div className="mt-16">
          <h3 className="text-3xl font-bold mb-8 border-b pb-2 text-gray-800 dark:text-gray-200">
            Movies Appeared In
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filmsAppearedIn.map((film) => (
              <CardComp key={film.id} item={film} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
