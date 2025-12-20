import React from 'react'

const detailsPage = ({ searchParams }) => {
    return (
        <section className="py-10 border-t border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row">
                    {/* <!-- Articles Feed --> */}
                    <div className="lg:w-2/3 lg:pr-12">
                        {/* <!-- Article Header --> */}
                        <div className="container mx-auto px-4 py-8 max-w-4xl">
                            <div className="mb-8">
                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">The Ultimate Guide to Tailwind
                                    CSS v4: What's New and Improved</h1>

                                <div className="flex items-center mb-6">
                                    <img src="https://learnwithsumit.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finstructor.de111715.jpg&w=828&q=75" alt="Sumit Saha" className="h-12 w-12 rounded-full mr-4" />
                                    <div>
                                        <div className="flex items-center">
                                            <span className="font-medium mr-2">Sumit Saha</span>
                                            <button className="text-green-600 text-sm font-medium">Follow</button>
                                        </div>
                                        <div className="flex items-center text-gray-500 text-sm mt-1">
                                            <span>May 14, 2025</span>
                                            <span className="mx-1">·</span>
                                            <span className="bg-gray-100 px-2 py-1 rounded-full">Web Development</span>
                                        </div>
                                    </div>
                                </div>


                            </div>



                            {/* <!-- Article Content --> */}
                            <div className="article-content">
                                <p>Tailwind CSS has revolutionized the way developers approach web styling with its
                                    utility-first methodology. With the release of Tailwind CSS v4, the framework has taken
                                    another significant leap forward, introducing a host of new features and improvements
                                    that make it even more powerful and developer-friendly.</p>

                                <p>In this comprehensive guide, we'll explore everything that's new and improved in Tailwind
                                    CSS v4, from performance enhancements to new utilities and customization options.
                                    Whether you're a seasoned Tailwind user or just getting started, this article will help
                                    you leverage the full potential of this latest version.</p>

                                <h2>What's New in Tailwind CSS v4?</h2>

                                <p>Tailwind CSS v4 brings several major improvements and new features that enhance both the
                                    developer experience and the end-user performance. Let's dive into the most significant
                                    changes:</p>

                                <h3>1. Improved Performance</h3>

                                <p>One of the most notable improvements in Tailwind CSS v4 is the significant boost in
                                    performance. The Tailwind team has completely rewritten the core engine, resulting in:
                                </p>

                                <ul>
                                    <li>Faster build times (up to 10x faster than v3)</li>
                                    <li>Reduced memory usage during builds</li>
                                    <li>Smaller CSS output with better optimization</li>
                                    <li>Improved tree-shaking capabilities</li>
                                </ul>

                                <p>These performance enhancements make Tailwind CSS v4 much more efficient, especially for
                                    larger projects where build times and output size are critical factors.</p>

                                <h3>2. New Color System</h3>

                                <p>Tailwind CSS v4 introduces a completely revamped color system that provides more
                                    flexibility and consistency:</p>

                                <ul>
                                    <li>Extended color palette with more shades and variations</li>
                                    <li>Improved color naming convention for better intuition</li>
                                    <li>Support for custom color spaces (RGB, HSL, LCH, etc.)</li>
                                    <li>Better dark mode color handling</li>
                                </ul>

                                <p>The new color system makes it easier to create cohesive and accessible color schemes
                                    across your projects.</p>

                                <blockquote>
                                    "The new color system in Tailwind CSS v4 is a game-changer. It gives designers and
                                    developers unprecedented control over their color palettes while maintaining the
                                    simplicity that Tailwind is known for."
                                </blockquote>

                                <h3>3. Enhanced Responsive Design</h3>

                                <p>Responsive design gets a major upgrade in Tailwind CSS v4 with:</p>

                                <ul>
                                    <li>New container queries support for component-based responsive design</li>
                                    <li>Additional breakpoint options and customization</li>
                                    <li>Improved handling of complex responsive layouts</li>
                                    <li>Better support for modern CSS features like subgrid</li>
                                </ul>

                                <p>These enhancements make it easier to create truly responsive designs that adapt not just
                                    to screen sizes but also to container contexts.</p>

                                <h3>4. Advanced Animation Utilities</h3>

                                <p>Animation capabilities have been significantly expanded in Tailwind CSS v4:</p>

                                <ul>
                                    <li>More built-in animation presets</li>
                                    <li>Easier customization of animation properties</li>
                                    <li>Support for scroll-driven animations</li>
                                    <li>View transitions API integration</li>
                                </ul>

                                <p>These new animation utilities make it much simpler to add engaging motion to your
                                    interfaces without writing custom CSS.</p>

                                <h2>Code Example: Using the New Features</h2>

                                <p>Here's a simple example of how you can use some of the new features in Tailwind CSS v4:
                                </p>
                                <pre><code>&lt;div class="container-query:md:flex-row flex flex-col gap-4 p-6 bg-surface-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"&gt;
                                    &lt;div class="flex-1 space-y-4"&gt;
                                    &lt;h2 class="text-2xl font-bold text-primary-600 dark:text-primary-400"&gt;Product Title&lt;/h2&gt;
                                    &lt;p class="text-surface-900/80 dark:text-surface-100/80"&gt;Product description goes here...&lt;/p&gt;
                                    &lt;button class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 animate-in slide-in-from-bottom duration-300"&gt;
                                    Add to Cart
                                    &lt;/button&gt;
                                    &lt;/div&gt;
                                    &lt;div class="aspect-square w-full container-query:md:w-1/3 rounded-lg overflow-hidden"&gt;
                                    &lt;img src="product-image.jpg" alt="Product" class="w-full h-full object-cover" /&gt;
                                    &lt;/div&gt;
                                    &lt;/div&gt;</code></pre>


                                <p>This example showcases several new features:</p>

                                <ul>
                                    <li>Container queries with the <code>container-query:md:</code> prefix</li>
                                    <li>New color opacity syntax with <code>text-surface-900/80</code></li>
                                    <li>Animation utilities with <code>animate-in slide-in-from-bottom</code></li>
                                    <li>Improved dark mode handling</li>
                                </ul>

                                <h2>Migration from Tailwind CSS v3</h2>

                                <p>If you're currently using Tailwind CSS v3, migrating to v4 requires some adjustments, but
                                    the Tailwind team has made the process as smooth as possible:</p>

                                <ol>
                                    <li>Update your dependencies to the latest versions</li>
                                    <li>Review and update your color usage to match the new color system</li>
                                    <li>Check for any deprecated utilities and replace them with their v4 equivalents</li>
                                    <li>Take advantage of the new features by gradually incorporating them into your
                                        codebase</li>
                                </ol>

                                <p>The official migration guide provides detailed instructions and automated tools to help
                                    with the transition.</p>

                                <h2>Conclusion</h2>

                                <p>Tailwind CSS v4 represents a significant evolution of the framework, bringing substantial
                                    improvements in performance, flexibility, and developer experience. The new color
                                    system, enhanced responsive design capabilities, and advanced animation utilities make
                                    it an even more powerful tool for creating modern, responsive web interfaces.</p>

                                <p>Whether you're building a simple landing page or a complex web application, Tailwind CSS
                                    v4 provides the tools you need to create beautiful, functional designs with minimal
                                    effort. By embracing these new features and improvements, you can take your web
                                    development workflow to the next level.</p>

                                <p>Have you started using Tailwind CSS v4 yet? What features are you most excited about?
                                    Share your thoughts and experiences in the comments below!</p>
                            </div>


                            <section className="bg-gray-50 py-12 mt-12">
                                <div className="container mx-auto px-4 max-w-4xl">
                                    <h3 className="text-xl font-bold mb-6">Recommended Blogs</h3>

                                    <div className="grid grid-cols-2 gap-4">
                                        <article className="mb-10 pb-10 border-b border-gray-200">
                                            <div className="flex items-center mb-4">
                                                <img src="https://learnwithsumit.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finstructor.de111715.jpg&w=828&q=75" alt="Author"
                                                    className="h-6 w-6 rounded-full mr-2" />
                                                <span className="text-sm font-medium">Sumit Saha</span>
                                            </div>
                                            <h2 className="text-xl font-bold mb-2 hover:underline cursor-pointer">The Ultimate
                                                Guide to Tailwind CSS v4: What's New and Improved</h2>
                                            <p className="text-gray-700 mb-4">Discover the latest features and improvements in
                                                Tailwind CSS v4 and how they can enhance your web development workflow.</p>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center text-gray-500 text-sm">
                                                    <span>May 14</span>
                                                    <span className="mx-1">·</span>
                                                    <span className="bg-gray-100 px-2 py-1 rounded-full">Web Development</span>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                                                        viewBox="0 0 20 20" fill="currentColor">
                                                        <path fill-rule="evenodd"
                                                            d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"
                                                            clip-rule="evenodd" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </article>

                                        <article className="mb-10 pb-10 border-b border-gray-200">
                                            <div className="flex items-center mb-4">
                                                <img src="https://learnwithsumit.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finstructor.de111715.jpg&w=828&q=75" alt="Author"
                                                    className="h-6 w-6 rounded-full mr-2" />
                                                <span className="text-sm font-medium">Sumit Saha</span>
                                            </div>
                                            <h2 className="text-xl font-bold mb-2 hover:underline cursor-pointer">The Ultimate
                                                Guide to Tailwind CSS v4: What's New and Improved</h2>
                                            <p className="text-gray-700 mb-4">Discover the latest features and improvements in
                                                Tailwind CSS v4 and how they can enhance your web development workflow.</p>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center text-gray-500 text-sm">
                                                    <span>May 14</span>
                                                    <span className="mx-1">·</span>
                                                    <span className="bg-gray-100 px-2 py-1 rounded-full">Web Development</span>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                                                        viewBox="0 0 20 20" fill="currentColor">
                                                        <path fill-rule="evenodd"
                                                            d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"
                                                            clip-rule="evenodd" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </article>

                                        <article className="mb-10 pb-10 border-b border-gray-200">
                                            <div className="flex items-center mb-4">
                                                <img src="https://learnwithsumit.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finstructor.de111715.jpg&w=828&q=75" alt="Author"
                                                    className="h-6 w-6 rounded-full mr-2" />
                                                <span className="text-sm font-medium">Sumit Saha</span>
                                            </div>
                                            <h2 className="text-xl font-bold mb-2 hover:underline cursor-pointer">The Ultimate
                                                Guide to Tailwind CSS v4: What's New and Improved</h2>
                                            <p className="text-gray-700 mb-4">Discover the latest features and improvements in
                                                Tailwind CSS v4 and how they can enhance your web development workflow.</p>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center text-gray-500 text-sm">
                                                    <span>May 14</span>
                                                    <span className="mx-1">·</span>
                                                    <span className="bg-gray-100 px-2 py-1 rounded-full">Web Development</span>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                                                        viewBox="0 0 20 20" fill="currentColor">
                                                        <path fill-rule="evenodd"
                                                            d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"
                                                            clip-rule="evenodd" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </article>

                                        <article className="mb-10 pb-10 border-b border-gray-200">
                                            <div className="flex items-center mb-4">
                                                <img src="https://learnwithsumit.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finstructor.de111715.jpg&w=828&q=75" alt="Author"
                                                    className="h-6 w-6 rounded-full mr-2" />
                                                <span className="text-sm font-medium">Sumit Saha</span>
                                            </div>
                                            <h2 className="text-xl font-bold mb-2 hover:underline cursor-pointer">The Ultimate
                                                Guide to Tailwind CSS v4: What's New and Improved</h2>
                                            <p className="text-gray-700 mb-4">Discover the latest features and improvements in
                                                Tailwind CSS v4 and how they can enhance your web development workflow.</p>
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center text-gray-500 text-sm">
                                                    <span>May 14</span>
                                                    <span className="mx-1">·</span>
                                                    <span className="bg-gray-100 px-2 py-1 rounded-full">Web Development</span>
                                                </div>
                                                <button className="text-gray-400 hover:text-gray-600">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"
                                                        viewBox="0 0 20 20" fill="currentColor">
                                                        <path fill-rule="evenodd"
                                                            d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"
                                                            clip-rule="evenodd" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </article>
                                    </div>
                                </div>
                            </section>

                        </div>
                    </div>

                    {/* <!-- Sidebar --> */}
                    <div className="lg:w-1/3 mt-10 lg:mt-0">
                        <div className="sticky top-20">
                            <div className="mb-8">
                                <h3 className="text-lg font-bold mb-4">Discover more of what matters to you</h3>
                                <div className="flex flex-wrap gap-2">

                                    <a href="#"
                                        className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">Data
                                        Science</a>
                                    <a href="#"
                                        className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">Technology</a>
                                    <a href="#"
                                        className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">Self
                                        Improvement</a>

                                    <a href="#"
                                        className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">Relationships</a>
                                    <a href="#"
                                        className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">Machine
                                        Learning</a>
                                    <a href="#"
                                        className="bg-gray-100 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors">Productivity</a>
                                </div>
                            </div>

                            {/* <!-- Footer Links --> */}
                            <div className="mt-8 border-t border-gray-200 pt-8">
                                <div className="flex flex-wrap text-sm text-gray-500 gap-x-4 gap-y-2">
                                    <a href="#" className="hover:text-gray-700">Help</a>
                                    <a href="#" className="hover:text-gray-700">Status</a>
                                    <a href="#" className="hover:text-gray-700">Writers</a>
                                    <a href="#" className="hover:text-gray-700">Blog</a>
                                    <a href="#" className="hover:text-gray-700">Careers</a>
                                    <a href="#" className="hover:text-gray-700">Privacy</a>
                                    <a href="#" className="hover:text-gray-700">Terms</a>
                                    <a href="#" className="hover:text-gray-700">About</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default detailsPage
