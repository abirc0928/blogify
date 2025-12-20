import ArticleFeed from "@/components/ArticleFeed"
import Sidebar from "@/components/Sidebar"
import SortingDropdown from "@/components/SortingDropdown"
import data from "../../data/data.json"
import { buildQuery } from "@/utils/buildQuery"
import LoadMoreBtn from "@/components/LoadMoreBtn"
import { totalItemsToShow } from "@/utils/totalItemsToShow"

export default function Home({ searchParams }) {
  const activeCategory = searchParams?.category
    ? searchParams.category.split(',')
    : []

  const sortBy = searchParams?.sortby || "latest"
  const page = parseInt(searchParams?.page) || 1

  // Filter by categories
  const filteredData = activeCategory.length
    ? data.filter(item => activeCategory.includes(item.category))
    : data

  // Sort filtered data
  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === "oldest") return new Date(a.date) - new Date(b.date)
    return new Date(b.date) - new Date(a.date)
  })

  // Slice data according to Load More
  const blogData = sortedData.slice(0, totalItemsToShow(page))

  // Load More URL
  const loadMoreUrl = buildQuery({
    activeCategory,
    sortBy,
    page: page + 1
  })

  return (
    <div className="bg-white text-gray-900">
      <section className="py-10 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row">

            <div className="lg:w-2/3 lg:pr-12">
              <SortingDropdown sortBy={sortBy} searchParams={searchParams} />

              <ArticleFeed blogData={blogData} activeCategory={activeCategory} />

              {totalItemsToShow(page) < sortedData.length && (
                <LoadMoreBtn loadMoreUrl={loadMoreUrl} />
              )}
            </div>

            <Sidebar
              blogData={data}
              activeCategory={activeCategory}
              searchParams={searchParams}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
