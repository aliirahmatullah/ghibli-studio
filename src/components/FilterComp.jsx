import { TextInput, Select } from "flowbite-react";
import { HiSearch } from "react-icons/hi";

// Menggabungkan input pencarian (search) dan dropdown pengurutan (sort) dalam 1 komponen
export default function FilterComp({
    searchQuery,
    onSearchChange,
    sortOption,
    onSortChange,
    searchPlaceholder = "Search...",
    sortOptions = [],
}) {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 max-w-5xl mx-auto">
            {/* Input Pencarian */}
            <div className="w-full md:w-1/2">
                <TextInput
                    id="search"
                    type="text"
                    icon={HiSearch}
                    placeholder={searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>

            {/* Dropdown Sorting */}
            <div className="w-full md:w-1/4">
                <Select
                    id="sort"
                    value={sortOption}
                    onChange={(e) => onSortChange(e.target.value)}
                >
                    {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </Select>
            </div>
        </div>
    );
}
