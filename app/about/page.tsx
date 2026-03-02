import Image from "next/image";
import Navbar from "../components/Navbar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* About Us - description and image */}
      <section className="w-full py-16">
        <h1 className="mb-12 text-2xl font-semibold tracking-tight text-zinc-900">
          About Us
        </h1>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-zinc-200">
            <Image
              src="/background.jpg"
              alt="Easy Canned Food - Our story"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-[15px] leading-[1.7] text-zinc-600">
              Easy Premium Canned Food is dedicated to bringing you high-quality,
              convenient canned products that don&apos;t compromise on taste or
              nutrition. Our mission is to make wholesome meals accessible for
              everyone, whether you&apos;re at home, at work, or on the go.
            </p>
            <p className="text-[15px] leading-[1.7] text-zinc-600">
              With a focus on quality ingredients and traditional recipes, we
              create products that bring comfort and flavor to your table. From
              curries and legumes to vegetable dishes, each can is crafted with
              care to deliver the best experience.
            </p>
            <p className="text-[15px] leading-[1.7] text-zinc-600">
              No fire needed, beauty unbroken—an Easy dish ready whenever you
              need it.
            </p>
          </div>
        </div>
      </section>

      {/* Our missions - 3 boxes */}
      <section className="w-full py-16">
        <h2 className="mb-10 text-xl font-semibold tracking-tight text-zinc-900">
          Our Missions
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
    </div>
  );
}
