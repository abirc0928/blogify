import React from 'react'

const SidebarFooterLink = () => {
    const footerLinks = [
        { label: "Help", href: "#" },
        { label: "Status", href: "#" },
        { label: "Writers", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Privacy", href: "#" },
        { label: "Terms", href: "#" },
        { label: "About", href: "#" },
    ]

    return (
        <div className="mt-8 border-t border-gray-200 pt-8">
            <div className="flex flex-wrap text-sm text-gray-500 gap-x-4 gap-y-2">
                {footerLinks.map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        className="hover:text-gray-700"
                    >
                        {link.label}
                    </a>
                ))}
            </div>
        </div>

    )
}

export default SidebarFooterLink
