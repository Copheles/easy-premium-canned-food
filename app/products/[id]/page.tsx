import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import { getProductById, getRelatedProducts } from "../../../lib/products";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(parseInt(id, 10));
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} | Easy Premium Canned Food`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const productId = parseInt(id, 10);
  const product = getProductById(productId);

  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product);

  return (
    <div className="min-h-screen bg-white ">
      <Navbar />

      <main className="mx-auto w-full max-w-[1200px] py-12">
        {/* Breadcrumb */}
        <nav className="mb-10 text-[14px] text-zinc-500">
          <Link href="/products" className="hover:text-zinc-900">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-zinc-900">{product.name}</span>
        </nav>

        {/* Product content */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-6">
          {/* Image */}
          <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl bg-zinc-100 lg:w-[420px]">
            <Image
              src="/background.jpg"
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
            />
          </div>

          {/* Details */}
          <div className="min-w-0 flex-1">
            <span className="mb-2 block text-[12px] font-medium uppercase tracking-widest text-zinc-400">
              {product.category}
            </span>
            <h1 className="mb-6 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              {product.name}
            </h1>
            <p className="mb-8 text-[15px] leading-relaxed text-zinc-600">
              {product.description}
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-[15px] font-semibold text-zinc-900">Net weight</p>
                <p className="mt-1 text-[17px] text-zinc-600">400g</p>
              </div>
              <div>
                <p className="text-[15px] font-semibold text-zinc-900">Shelf life</p>
                <p className="mt-1 text-[17px] text-zinc-600">24 months</p>
              </div>
              <div>
                <p className="text-[15px] font-semibold text-zinc-900">Storage</p>
                <p className="mt-1 text-[17px] text-zinc-600">Cool, dry place</p>
              </div>
              <div>
                <p className="text-[15px] font-semibold text-zinc-900">Ingredients</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-zinc-600">
                  <li>Meat</li>
                  <li>Onion</li>
                  <li>Garlic</li>
                  <li>Spices</li>
                  <li>Oil</li>
                  <li>Salt</li>
                </ul>
              </div>
            </div>

            {/* Blog links */}
            <div className="mt-10 space-y-3">
              <p className="text-[15px] font-semibold text-zinc-900">Related blogs</p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/blogs"
                  className="text-[15px] text-zinc-600 underline underline-offset-2 transition-colors hover:text-zinc-900"
                >
                  Website blog
                </Link>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-zinc-600 underline underline-offset-2 transition-colors hover:text-zinc-900"
                >
                  Facebook blog
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 border-t border-zinc-200 pt-16">
            <h2 className="mb-8 text-xl font-semibold tracking-tight text-zinc-900">
              You might also like
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  href={`/products/${related.id}`}
                  className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-square bg-zinc-100">
                    <Image
                      src="/background.jpg"
                      alt={related.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[12px] font-medium uppercase tracking-wider text-zinc-400">
                      {related.category}
                    </span>
                    <h3 className="mt-1 text-[15px] font-medium text-zinc-900 group-hover:text-zinc-700">
                      {related.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
