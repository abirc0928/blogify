import ArticleFeed from "@/components/ArticleFeed"
import LoadMoreBtn from "@/components/LoadMoreBtn"
import SortingDropdown from "@/components/SortingDropdown"
import data from "../../data/data.json"
import Sidebar from "@/components/Sidebar"

export default function Home({ searchParams }) {
  const activeCategory = searchParams?.category || null

  return (
    <>
      <div className="bg-white text-gray-900">
        <section className="py-10 border-t border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row">

              <div className="lg:w-2/3 lg:pr-12">
                <SortingDropdown blogData={data} />

                <ArticleFeed
                  blogData={data}
                  activeCategory={activeCategory}
                />

                <LoadMoreBtn />
              </div>
              <Sidebar
                blogData={data}
                activeCategory={activeCategory}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
