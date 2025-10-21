import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-900 text-white px-4 py-3 flex gap-5">
            <Link href="/" className="hover:text-blue-400">Home</Link>
            <Link href="/blog/1" className="hover:text-blue-400">Blog</Link>
            <Link href="/about" className="hover:text-blue-400">About</Link>
            <Link href="/contact" className="hover:text-blue-400">Contact</Link>
        </nav>
    );
}
