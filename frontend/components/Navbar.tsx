import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 fixed top-0 left-0 w-full z-50 bg-transparent">
      {/* Logo */}
      <Link href="/">
        <Image
          src="/logo-savify-no-background.png"
          alt="Savify Logo"
          width={36}
          height={36}
          className="object-contain"
        />
      </Link>

      {/* Nav links + Auth buttons */}
      <div className="flex items-center space-x-6">
        <Link href="#about" className="text-white/80 hover:text-white transition text-sm tracking-wide">
          about us
        </Link>
        <Link href="#learn" className="text-white/80 hover:text-white transition text-sm tracking-wide">
          learn
        </Link>
        <Link href="/pricing" className="text-white/80 hover:text-white transition text-sm tracking-wide">
          prices
        </Link>

        <Link
          href="/auth/login"
          className="px-5 py-2 rounded-full bg-white/90 text-gray-800 font-semibold text-sm hover:bg-white transition"
        >
          Login
        </Link>
        <Link
          href="/auth/signup"
          className="px-5 py-2 rounded-full border border-white/60 text-white font-semibold text-sm hover:bg-white/10 transition"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
}
