import React from 'react'
import data from '../../../data/data.json'
import { slug } from '@/utils/slug'
import Sidebar from '@/components/Sidebar'
import RecommendedBlog from '@/components/RecommendedBlog'
import BlogHeader from '@/components/BlogHeader'

const detailsPage = ({ params }) => {
    const blog = data.filter((item) => slug(item.title) === params.slug)
    const alRecommendedBlogs = data.filter((item) => item.category === blog[0].category)
    const recommendedBlog = alRecommendedBlogs.filter((item) => item.title != blog[0].title)

    return (
        <section className="py-10 border-t border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row">
                    {/* <!-- Articles Feed --> */}
                    <div className="lg:w-2/3 lg:pr-12">
                        <div className="container mx-auto px-4 py-8 max-w-4xl">
                            {/* <!-- Article Header --> */}
                            <BlogHeader blog={blog}></BlogHeader>
                            {/* <!-- Article Content --> */}
                            <div className="article-content"
                                dangerouslySetInnerHTML={{ __html: (blog[0].description) }}>
                            </div>

                            <RecommendedBlog recommendedBlog={recommendedBlog}></RecommendedBlog>
                        </div>

                    </div>
                    {/* <!-- Sidebar --> */}
                    <Sidebar
                        blogData={data}
                    ></Sidebar>
                </div>
            </div>
        </section>
    )
}

export default detailsPage
