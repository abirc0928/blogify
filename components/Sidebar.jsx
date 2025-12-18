import SidebarFooterLink from './SidebarFooterLink'
import Link from 'next/link'

const Sidebar = ({ blogData, activeCategory }) => {
    let categorieParam = ""
    const categories = [...new Set(blogData.map(item => item.category))]

    // const multiCategorieParam = (item) => {
    //     console.log(item)
    //    return categorieParam = categorieParam + "&" + item
    // }
    return (
        <div className="lg:w-1/3 mt-10 lg:mt-0">
            <div className="sticky top-20">
                <div className="mb-8">
                    <h3 className="text-lg font-bold mb-4">Discover more of what matters to you</h3>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((item) => {
                            const isActive = item === activeCategory

                            return (
                                <Link
                                    key={item}
                                      href={!isActive ? `?category=${item}` : "/"}
                                    // href={!isActive ? `?category=${multiCategorieParam(item)}` : "/"}
                                     
                                    className={`px-4 py-2 rounded-full text-sm transition-colors
                                        ${isActive
                                            ? "bg-green-200 font-medium hover:bg-green-300"
                                            : "bg-gray-100 hover:bg-gray-200"
                                        }
                                    `}
                                >
                                    {item}
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* <!-- Footer Links --> */}
                <SidebarFooterLink></SidebarFooterLink>
            </div>
        </div>
    )
}

export default Sidebar
