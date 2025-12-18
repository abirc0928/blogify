export function getFirstBlock(html) {
    const match = html.match(/<([a-z][\w-]*)\b[^>]*>[\s\S]*?<\/\1>/i)
    return match ? match[0] : ""
}


