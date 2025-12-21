import Image from 'next/image'
import React from 'react'

const BlogHeader = ({ blog }) => {
    return (
        <div className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">{blog[0]?.title}</h1>

            <div className="flex items-center mb-6">
                <img
                    src={blog[0]?.author.avatar}
                    alt="Sumit Saha"
                    className="h-12 w-12 rounded-full mr-4"
                />
                <div>
                    <div className="flex items-center">
                        <span className="font-medium mr-2">{blog[0]?.author.name}</span>
                        <button className="text-green-600 text-sm font-medium">Follow</button>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                        <span>{blog[0]?.date}</span>
                        <span className="mx-1">·</span>
                        <span className="bg-gray-100 sm:px-2 px-5 sm:py-1 py-2 rounded-full">{blog[0]?.category}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BlogHeader
