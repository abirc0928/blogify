export function buildQuery({
  activeCategory = [],
  sortBy = 'latest',
  page = 1,
  basePath = '/blog'
}) {
  const query = new URLSearchParams()

  if (activeCategory.length) {
    query.set('category', activeCategory.join(','))
  }

  if (sortBy) query.set('sortby', sortBy)
  if (page) query.set('page', page)

  return `${basePath}?${query.toString()}`
}
