import Link from 'next/link'
import React from 'react'

const LoadMoreBtn = ({ loadMoreUrl }) => {
    return (
        <div className="text-center">
            <Link
                href={loadMoreUrl}
                scroll={false}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-full hover:bg-gray-50 transition-colors"
            >
                Load More
            </Link>
        </div>
    )
}

export default LoadMoreBtn
