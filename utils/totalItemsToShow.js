export const totalItemsToShow = (page) => {
    const itemsPerPage = 3
    const currentPage = parseInt(page) || 1
    return itemsPerPage * currentPage
}