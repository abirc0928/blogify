export const slug = (title) => {
    const slug = title.toLowerCase().trim().split(" ").join("-")
    return slug
}