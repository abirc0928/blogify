import React from 'react'
import data from '../../../data/data.json'
import { slug } from '@/utils/slug'
import Sidebar from '@/components/Sidebar'
import RecommendedBlog from '@/components/RecommendedBlog'
import BlogHeader from '@/components/BlogHeader'
import { notFound } from 'next/navigation'

const DetailsPage = ({ params }) => {
  const blog = data.find((item) => slug(item.title) === params?.slug)
  
  if (!blog) {
    notFound()
  }

  const recommendedBlog = data.filter(
    (item) => item.category === blog.category && item.title !== blog.title
  )

  return (
    <section className="py-10 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row">
          {/* Articles Feed */}
          <div className="lg:w-2/3 lg:pr-12">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
              {/* Article Header */}
              <BlogHeader blog={[blog]} />

              {/* Article Content */}
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: blog.description }}
              />

              {/* Recommended Blogs */}
              <RecommendedBlog recommendedBlog={recommendedBlog} />
            </div>
          </div>

          {/* Sidebar */}
          <Sidebar blogData={data} />
        </div>
      </div>
    </section>
  )
}

export default DetailsPage
