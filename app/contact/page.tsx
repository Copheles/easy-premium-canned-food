import Navbar from "../components/Navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Contact content */}
      <section className="mx-auto w-full max-w-2xl py-16">
        <h1 className="mb-2 text-2xl font-semibold tracking-tight text-zinc-900">
          Contact Us
        </h1>
        <p className="mb-12 text-[15px] text-zinc-600">
          Get in touch with us. We&apos;d love to hear from you.
        </p>

        <div className="mb-12 space-y-6">
          <div>
            <h3 className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
              Address
            </h3>
            <p className="text-[15px] text-zinc-900">Yangon, Myanmar</p>
          </div>
          <div>
            <h3 className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
              Phone
            </h3>
            <a
              href="tel:+95123456789"
              className="text-[15px] text-zinc-900 hover:underline"
            >
              +95 1 234 567 89
            </a>
          </div>
          <div>
            <h3 className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
              Email
            </h3>
            <a
              href="mailto:info@easypremium.com"
              className="text-[15px] text-zinc-900 hover:underline"
            >
              info@easypremium.com
            </a>
          </div>
        </div>

        <form className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-[13px] font-medium text-zinc-600"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-[15px] text-zinc-900 outline-none transition-colors focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-[13px] font-medium text-zinc-600"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-lg border border-zinc-200 px-4 py-3 text-[15px] text-zinc-900 outline-none transition-colors focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-[13px] font-medium text-zinc-600"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full resize-none rounded-lg border border-zinc-200 px-4 py-3 text-[15px] text-zinc-900 outline-none transition-colors focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
              placeholder="Your message..."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 px-4 py-3 text-[15px] font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Send message
          </button>
        </form>
      </section>
    </div>
  );
}
