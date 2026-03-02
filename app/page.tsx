import ProductCarousel from "./components/ProductCarousel";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Background image area */}
      <section className="relative w-full pt-6">
        <div
          className="aspect-[12/5] w-full overflow-hidden rounded-xl bg-zinc-100"
          style={{
            backgroundImage: "url(/background.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </section>

      {/* Latest News - 3 placeholder boxes */}
      <section className="w-full py-16">
        <h2 className="mb-10 text-xl font-semibold tracking-tight text-zinc-900">
          Latest news
        </h2>
        <div className="grid gap-8 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-7/4 rounded-xl border border-zinc-200 bg-zinc-50"
            />
          ))}
        </div>
      </section>
      {/* Two sections side by side - logo + info */}
      <section className="w-full py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left section */}
          <div className="flex flex-col items-center gap-6 rounded-xl border border-zinc-200 bg-zinc-50/50 p-10">
            <div className="h-20 w-20 shrink-0 rounded-xl border border-zinc-200 bg-zinc-100" />
            <ul className="flex flex-col gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <li
                  key={i}
                  className="h-4 w-3/4 rounded border border-zinc-200 bg-white"
                />
              ))}
            </ul>
          </div>
          {/* Right section */}
          <div className="flex flex-col items-center gap-6 rounded-xl border border-zinc-200 bg-zinc-50/50 p-10">
            <div className="h-20 w-20 shrink-0 rounded-xl border border-zinc-200 bg-zinc-100" />
            <ul className="flex flex-col gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <li
                  key={i}
                  className="h-4 w-3/4 rounded border border-zinc-200 bg-white"
                />
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* Products - 3x3 layout with arrows */}
      <ProductCarousel />
    </div>
  );
}
