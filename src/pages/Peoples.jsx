import { useContext, useState } from "react";
import { GhibliContext } from "../context/GhibliContext";
import CardList from "../components/CardList";
import FilterComp from "../components/FilterComp";
import PaginationComp from "../components/PaginationComp";
import { Spinner } from "flowbite-react";

export default function Peoples() {
  // Mengambil data khusus karakter (people) dari Gudang Utama (Context)
  const { people, loading, error } = useContext(GhibliContext);

  // State Lokal untuk mengatur tampilan halaman ini
  const [searchQuery, setSearchQuery] = useState(""); // Menyimpan kata kunci pencarian karakter
  const [sortOption, setSortOption] = useState("name"); // Menyimpan opsi urutan (default: Abjad Nama)
  const [currentPage, setCurrentPage] = useState(1); // Menyimpan posisi halaman saat ini
  const itemsPerPage = 8; // Membatasi hanya 8 karakter per halaman

  // Menampilkan animasi putar (Spinner) jika data di Context masih proses Fetch
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="xl" />
      </div>
    );
  }

  // Menampilkan teks error jika proses Fetch gagal
  if (error) {
    return <div className="text-center text-red-500 mt-10">Error: {error}</div>;
  }

  // Pencarian Karakter (Search)
  const filteredPeople = people.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // Pengurutan Karakter (Sorting)
  const sortedPeople = [...filteredPeople].sort((a, b) => {
    if (sortOption === "name") {
      return a.name.localeCompare(b.name);
    } else if (sortOption === "age") {
      const aAge = isNaN(parseInt(a.age)) ? 999 : parseInt(a.age);
      const bAge = isNaN(parseInt(b.age)) ? 999 : parseInt(b.age);
      return aAge - bAge;
    }
    return 0;
  });

  // Penomoran Halaman (Pagination)
  const totalPages = Math.ceil(sortedPeople.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPeople = sortedPeople.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // Opsi sorting untuk dropdown di FilterComp
  const sortOptions = [
    { value: "name", label: "Sort by Name (A-Z)" },
    { value: "age", label: "Sort by Age" },
  ];

  // Tampilan Render ke Layar
  return (
    <div className="container mx-auto px-4 mt-18 mb-10">
      <h1 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-green-500">
        Studio Ghibli Characters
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
        searchPlaceholder="Search characters by name..."
        sortOptions={sortOptions}
      />

      {paginatedPeople.length > 0 ? (
        <>
          <CardList data={paginatedPeople} type="people" />
          <PaginationComp
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      ) : (
        <div className="text-center text-gray-500 mt-10 text-xl">
          No characters match your search criteria.
        </div>
      )}
    </div>
  );
}
