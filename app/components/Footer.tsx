import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-100 bg-zinc-50/50">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Easy Premium Canned Food"
                width={120}
                height={48}
                className="h-14 w-auto object-contain border-0 shadow-none"
              />
            </Link>
            <p className="text-[14px] leading-relaxed text-zinc-600">
              High-quality canned food for everyone. No fire needed, beauty
              unbroken—an Easy dish ready whenever you need it.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-zinc-500">
              Quick links
            </h3>
            <ul className="flex flex-col gap-3 text-[14px] text-zinc-600">
              <li>
                <Link href="/" className="hover:text-zinc-900">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-zinc-900">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-zinc-900">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-zinc-900">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-zinc-900">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-zinc-500">
              Contact us
            </h3>
            <ul className="flex flex-col gap-3 text-[14px] text-zinc-600">
              <li>
                <span className="font-medium text-zinc-700">Address: </span>
                <br />
                Yangon, Myanmar
              </li>
              <li>
                <span className="font-medium text-zinc-700">Phone:</span>
                <br />
                <a href="tel:+95123456789" className="hover:text-zinc-900">
                  +95 1 234 567 89
                </a>
              </li>
              <li>
                <span className="font-medium text-zinc-700">Email:</span>
                <br />
                <a
                  href="mailto:info@easypremium.com"
                  className="hover:text-zinc-900"
                >
                  info@easypremium.com
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-zinc-500">
              Our products
            </h3>
            <ul className="flex flex-col gap-3 text-[14px] text-zinc-600">
              <li>Curries</li>
              <li>Legumes</li>
              <li>Vegetable dishes</li>
              <li>Fish & meat</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-200 pt-8">
          <p className="text-center text-[13px] text-zinc-500">
            © {new Date().getFullYear()} Easy Premium Canned Food. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
