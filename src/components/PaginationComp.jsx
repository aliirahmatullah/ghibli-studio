import { Pagination } from "flowbite-react";
export default function PaginationComp({ currentPage, totalPages, onPageChange }) {
    // Jika hanya ada 1 halaman atau kurang, tidak perlu tampilkan pagination
    if (totalPages <= 1) return null;

    return (
        <div className="flex overflow-x-auto sm:justify-center mt-10">
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={onPageChange}
                showIcons
            />
        </div>
    );
}
