import { getFirstBlock } from '@/utils/getFirstBlock'
import { slug } from '@/utils/slug'
import Link from 'next/link'
import React from 'react'

const RecommendedBlog = ({ recommendedBlog }) => {
    return (
        <>
            {
                recommendedBlog.length ?
                    <section className="bg-gray-50 py-12 mt-12">
                        <div className="container mx-auto sm:px-4  max-w-6xl">
                            <h3 className="text-xl md:text-2xl font-bold mb-6">
                                Recommended Blogs
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2  gap-6">
                                {recommendedBlog.map((item, index) => (
                                    <article
                                        key={index}
                                        className="bg-white p-5 rounded-lg border border-gray-200 hover:shadow-sm transition"
                                    >
                                        {/* Author */}
                                        <div className="flex items-center mb-3">
                                            <img
                                                src={item.author.avatar}
                                                alt={item.author.name}
                                                className="w-7 h-7 rounded-full mr-2"
                                            />
                                            <span className="text-sm font-medium">
                                                {item.author.name}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h2 className="text-lg md:text-xl font-bold mb-2 hover:underline">
                                            <Link href={`/blog/${slug(item.title)}`}>
                                                {item.title}
                                            </Link>
                                        </h2>

                                        {/* Excerpt */}
                                        <div
                                            className="text-gray-700 text-sm md:text-base mb-4 line-clamp-3"
                                            dangerouslySetInnerHTML={{
                                                __html: getFirstBlock(item.description),
                                            }}
                                        />

                                        {/* Footer */}
                                        <div className="flex justify-between items-center text-sm text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <span>{item.date || 'May 14'}</span>
                                                <span>·</span>
                                                <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">
                                                    {item.category}
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    : ""
            }
        </>
    )
}

export default RecommendedBlog
