import Link from "next/link"
import { buildQuery } from '@/utils/buildQuery'

const SortingDropdown = ({ sortBy, searchParams }) => {
  const options = [
    { label: "Latest", value: "latest" },
    { label: "Oldest", value: "oldest" },
  ]

  const activeCategory = searchParams?.category ? searchParams.category.split(',') : []

  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="text-sm font-medium text-gray-700">Sort by:</span>
      {options.map((opt) => (
        <Link
          key={opt.value}
          href={buildQuery({
            activeCategory,
            sortBy: opt.value,
            page: searchParams?.page
          })}
          className={`px-3 py-1 rounded border ${
            sortBy === opt.value
              ? "bg-green-200 font-medium"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
        >
          {opt.label}
        </Link>
      ))}
    </div>
  )
}

export default SortingDropdown
