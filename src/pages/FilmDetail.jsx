import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import CardPeople from "../components/CardPeople";
import { Spinner, Button } from "flowbite-react";
import { HiArrowLeft } from "react-icons/hi";

// Komponen Halaman Detail Film
// Menggunakan fetch API dengan params ID untuk mengambil data 1 film spesifik
export default function FilmDetail() {
  // Mengambil parameter ID dari URL
  const { id } = useParams();

  // State untuk menyimpan data film, karakter terkait, loading, dan error
  const [film, setFilm] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect untuk mengambil data film dan karakter setiap kali ID berubah
  useEffect(() => {
    const fetchFilmDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch data film berdasarkan ID
        const filmRes = await fetch(`https://ghibliapi.vercel.app/films/${id}`);
        if (!filmRes.ok) throw new Error("Gagal mengambil data film");
        const filmData = await filmRes.json();
        setFilm(filmData);

        // Fetch semua karakter untuk mencari yang ada di film ini
        // Menggunakan ?fields= params untuk mengambil hanya data yang diperlukan, karena api ghibli tidak menyediakan endpoint khusus
        const peopleRes = await fetch(
          `https://ghibliapi.vercel.app/people?fields=id,name,age,gender,eye_color,hair_color,films`,
        );
        if (!peopleRes.ok) throw new Error("Gagal mengambil data karakter");
        const peopleData = await peopleRes.json();

        // Filter karakter yang muncul di film ini berdasarkan id
        const filmPeopleIds = filmData.people.map((personUrl) =>
          personUrl.split("/").pop(),
        );
        const filtered = peopleData.filter((p) => filmPeopleIds.includes(p.id));
        setCharacters(filtered);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFilmDetail();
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

  if (!film) {
    return (
      <div className="container mx-auto px-4 mt-18 text-center text-xl">
        Film not found.
      </div>
    );
  }

  // 4. Merender Tampilan Detail
  return (
    <div className="container mx-auto px-4 mt-18 mb-10 max-w-6xl">
      {/* Tombol Kembali (Back) */}
      <div className="mb-6">
        <Link to="/films">
          <Button color="light" className="flex items-center gap-2">
            <HiArrowLeft /> Back to Movies
          </Button>
        </Link>
      </div>

      {/* Box Utama Detail Film */}
      <div className="flex flex-col md:flex-row gap-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="md:w-1/3 flex justify-center items-start">
          <img
            src={film.image}
            alt={`${film.title} Poster`}
            className="w-full max-w-md rounded-lg shadow-md object-cover"
          />
        </div>

        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {film.title}{" "}
            <span className="text-gray-500 text-2xl">
              ({film.release_date})
            </span>
          </h1>
          <h2 className="text-2xl text-gray-600 dark:text-gray-400 font-medium italic mb-6">
            {film.original_title} ({film.original_title_romanised})
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-lg">
            <div>
              <p className="mb-2">
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  Director:
                </span>{" "}
                {film.director}
              </p>
              <p className="mb-2">
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  Producer:
                </span>{" "}
                {film.producer}
              </p>
            </div>
            <div>
              <p className="mb-2">
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  Running Time:
                </span>{" "}
                {film.running_time} mins
              </p>
              <p className="mb-2">
                <span className="font-bold text-gray-800 dark:text-gray-200">
                  Score:
                </span>{" "}
                {film.rt_score}
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-gray-200">
              Synopsis
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {film.description}
            </p>
          </div>
        </div>
      </div>

      {/* Bagian Daftar Karakter */}
      {characters.length > 0 &&
        film.people.length > 0 &&
        film.people[0] !== "https://ghibliapi.vercel.app/people/" && (
          <div className="mt-16">
            <h3 className="text-3xl font-bold mb-8 border-b pb-2 text-gray-800 dark:text-gray-200">
              Characters in this Movie
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {characters.map((person) => (
                <CardPeople key={person.id} item={person} />
              ))}
            </div>
          </div>
        )}
    </div>
  );
}
