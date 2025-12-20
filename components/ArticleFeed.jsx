import { getFirstBlock } from "@/utils/getFirstBlock"
import { slug } from "@/utils/slug"
import Link from "next/link"

const ArticleFeed = ({ blogData }) => {

    return (
        <>
            {blogData.map((item, index) => (
                <article
                    key={index}
                    className="mb-10 pb-10 border-b border-gray-200"
                >
                    <div className="flex items-center mb-4">
                        <img
                            src={item.author.avatar}
                            alt={item.author.name}
                            className="h-6 w-6 rounded-full mr-2"
                        />
                        <span className="text-sm font-medium">
                            {item.author.name}
                        </span>
                    </div>

                    <h2
                        className="text-xl font-bold mb-2 hover:underline cursor-pointer"
                    >
                        <Link
                            href={`/blog/${slug(item.title)}`}
                        >
                            {item.title}
                        </Link>
                    </h2>

                    <div
                        className="text-gray-700 mb-4 prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ __html: getFirstBlock(item.description) }}
                    />

                    <div className="flex justify-between items-center">
                        <div className="flex items-center text-gray-500 text-sm">
                            <span>{item.date}</span>
                            <span className="mx-1">·</span>
                            <span className="bg-gray-100 px-2 py-1 rounded-full">
                                {item.category}
                            </span>
                        </div>
                    </div>
                </article>
            ))}
        </>
    )
}

export default ArticleFeed
