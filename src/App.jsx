import { Button, Spinner } from "flowbite-react";
import CardList from "./components/CardList";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { GhibliContext } from "./context/GhibliContext";

// Komponen App ini berfungsi sebagai Halaman Beranda (Home)
function App() {
  // Mengambil data dari Context (tanpa perlu fetch ulang)
  const { films, people, loading, error } = useContext(GhibliContext);

  // Jika data masih diambil dari API, tampilkan indikator loading
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="xl" />
      </div>
    );
  }

  // Jika pengambilan data gagal, tampilkan pesan error
  if (error) {
    return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
  }

  // Memotong data hanya untuk mengambil 4 item pertama (untuk dijadikan highlight di Home)
  const topFilms = films.slice(0, 4);
  const topPeople = people.slice(0, 4);

  // Merender tampilan halaman Home
  return (
    <>
      <div className="mt-18">
        <CardList data={topFilms} type="films">
          <h5 className="text-2xl font-bold mb-6">Movie List</h5>
        </CardList>

        <div className="flex justify-center mt-6">
          <Link to="/films">
            <Button className="bg-linear-to-br from-blue-500 to-red-500 text-white">
              Other Movies
            </Button>
          </Link>
        </div>
      </div>

      <div className="py-18">
        <CardList data={topPeople} type="people">
          <div className="flex justify-between mb-4">
            <h5 className="text-2xl font-bold mb-6">Character List</h5>
            <Link to="/peoples" className="text-blue-500 hover:text-blue-700">
              <Button className="bg-linear-to-br from-blue-400 to-red-600 text-white hover:bg-linear-to-b1 focus:ring-green-200 dark:focus:ring-green-800">
                More Characters
              </Button>
            </Link>
          </div>
        </CardList>
      </div>
    </>
  );
}

export default App;
