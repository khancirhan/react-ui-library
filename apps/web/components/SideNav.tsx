"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";

const navItems = [
    { href: "/", label: "Home" },
    { href: "/avatar", label: "Avatar" },
    { href: "/badge", label: "Badge" },
    { href: "/chip", label: "Chip" },
    { href: "/divider", label: "Divider" },
    { href: "/list", label: "List" },
    { href: "/table", label: "Table" },
    { href: "/tooltip", label: "Tooltip" },
];

export default function SideNav() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-2 text-sm">
            {navItems.map((item) => {
                const isActive =
                    item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={twMerge(
                            "block rounded px-3 py-2 transition-colors",
                            "hover:bg-neutral-800",
                            isActive && "bg-neutral-800 text-white font-medium"
                        )}
                    >
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}
