import { useContext, useState } from "react";
import { GhibliContext } from "../context/GhibliContext";
import CardList from "../components/CardList";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";
import { Spinner } from "flowbite-react";

export default function Films() {
  // Mengambil data dari context
  const { films, loading, error } = useContext(GhibliContext);

  const [searchQuery, setSearchQuery] = useState(""); // Menyimpan teks yang diketik di kolom pencarian
  const [sortOption, setSortOption] = useState("title"); // Menyimpan opsi sorting
  const [currentPage, setCurrentPage] = useState(1); // Menyimpan halaman saat ini untuk pagination
  const itemsPerPage = 4; // Menentukan berapa banyak film yang tampil di setiap halaman

  // tampilkan spinner loading saat data sedang diambil dari API
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="xl" />
      </div>
    );
  }

  // tampilkan pesan error jika terjadi kesalahan saat pengambilan data
  if (error) {
    return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
  }
  // Search
  const filteredFilms = films.filter(
    (film) =>
      film.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      film.description.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Sorting
  const sortedFilms = [...filteredFilms].sort((a, b) => {
    if (sortOption === "title") {
      return a.title.localeCompare(b.title);
    } else if (sortOption === "release_date") {
      return parseInt(b.release_date) - parseInt(a.release_date);
    } else if (sortOption === "rt_score") {
      return parseInt(b.rt_score) - parseInt(a.rt_score);
    }
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedFilms.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedFilms = sortedFilms.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // Dropdown
  const sortOptions = [
    { value: "title", label: "Sort by Title (A-Z)" },
    { value: "release_date", label: "Sort by Release Date (Newest)" },
    { value: "rt_score", label: "Sort by Score (Highest)" },
  ];

  return (
    <div className="container mx-auto px-4 mt-18 mb-10">
      <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-linear-to-r from-blue-500 to-purple-500">
        Studio Ghibli Movies
      </h1>
      <FilterComp
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        sortOption={sortOption}
        onSortChange={(val) => {
          setSortOption(val);
          setCurrentPage(1);
        }}
        searchPlaceholder="Search by title or description..."
        sortOptions={sortOptions}
      />
      {paginatedFilms.length > 0 ? (
        <>
          <CardList data={paginatedFilms} type="films" />
          <PaginationComp
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      ) : (
        <div className="text-center text-gray-500 mt-10 text-xl">
          No movies found matching your search criteria.
        </div>
      )}
    </div>
  );
}
